/**
 * One-shot Sanity → Payload import for All Seasons Masonry.
 * Reads dumps from /tmp/asm-import and env from .env.local.
 * Does not print PII or secrets.
 */
import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)

function loadEnvLocal() {
  try {
    const raw = readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
    for (const line of raw.split('\n')) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2]
    }
  } catch {
    /* optional */
  }
}

loadEnvLocal()

function assetUrlFromRef(ref) {
  if (!ref || typeof ref !== 'string') return null
  // image-{hash}-{w}x{h}-{ext}
  const m = ref.match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/)
  if (!m) return null
  return `https://cdn.sanity.io/images/d4m69pf2/production/${m[1]}-${m[2]}.${m[3]}`
}

function refId(value) {
  if (!value) return null
  if (typeof value === 'string') return value
  return value._ref || value.asset?._ref || null
}

function clip(text, max = 200) {
  if (!text) return text
  const s = String(text)
  return s.length <= max ? s : s.slice(0, max - 1).trimEnd() + '…'
}

function ptToLexical(blocks) {
  if (!Array.isArray(blocks) || !blocks.length) return undefined

  const rootChildren = []
  let listBuffer = null

  const flushList = () => {
    if (!listBuffer) return
    rootChildren.push({
      type: 'list',
      listType: listBuffer.listType,
      start: 1,
      tag: listBuffer.listType === 'number' ? 'ol' : 'ul',
      version: 1,
      children: listBuffer.items,
      direction: 'ltr',
      format: '',
      indent: 0,
    })
    listBuffer = null
  }

  for (const block of blocks) {
    if (block._type !== 'block') continue
    const textNodes = (block.children || []).map((span) => {
      let format = 0
      const marks = span.marks || []
      if (marks.includes('strong')) format |= 1
      if (marks.includes('em')) format |= 2
      if (marks.includes('underline')) format |= 8
      return {
        type: 'text',
        detail: 0,
        format,
        mode: 'normal',
        style: '',
        text: span.text || '',
        version: 1,
      }
    })

    if (block.listItem) {
      const listType = block.listItem === 'number' ? 'number' : 'bullet'
      if (!listBuffer || listBuffer.listType !== listType) {
        flushList()
        listBuffer = { listType, items: [] }
      }
      listBuffer.items.push({
        type: 'listitem',
        value: listBuffer.items.length + 1,
        version: 1,
        children: textNodes,
        direction: 'ltr',
        format: '',
        indent: 0,
      })
      continue
    }

    flushList()

    if (block.style && /^h[1-6]$/.test(block.style)) {
      rootChildren.push({
        type: 'heading',
        tag: block.style, // Lexical expects 'h2', not '2'
        version: 1,
        children: textNodes.length
          ? textNodes
          : [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: '', version: 1 }],
        direction: 'ltr',
        format: '',
        indent: 0,
      })
    } else {
      rootChildren.push({
        type: 'paragraph',
        version: 1,
        children: textNodes.length
          ? textNodes
          : [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: '', version: 1 }],
        direction: 'ltr',
        format: '',
        indent: 0,
        textFormat: 0,
      })
    }
  }
  flushList()

  return {
    root: {
      type: 'root',
      children: rootChildren,
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  }
}

async function download(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`download failed ${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const contentType = res.headers.get('content-type') || 'application/octet-stream'
  return { buf, contentType }
}

async function main() {
  const { getPayload } = await import('payload')
  const configModule = await import('../src/payload.config.ts')
  const config = configModule.default

  const payload = await getPayload({ config })
  const docs = JSON.parse(readFileSync('/tmp/asm-import/docs.json', 'utf8')).result
  const assets = JSON.parse(readFileSync('/tmp/asm-import/assets.json', 'utf8')).result

  const assetById = Object.fromEntries(assets.map((a) => [a._id, a]))
  const mediaBySanityId = {}
  const serviceBySanityId = {}

  // Admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@allseasonsmasonry.com'
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) throw new Error('ADMIN_PASSWORD required')
  const existingUsers = await payload.find({ collection: 'users', limit: 1, overrideAccess: true })
  if (!existingUsers.totalDocs) {
    await payload.create({
      collection: 'users',
      data: { email: adminEmail, password: adminPassword, name: 'Site Admin', role: 'admin' },
      overrideAccess: true,
    })
    console.log('created admin user')
  } else {
    console.log('admin user already exists')
  }

  async function ensureMedia(sanityAssetId, alt = '') {
    if (!sanityAssetId) return null
    if (mediaBySanityId[sanityAssetId]) return mediaBySanityId[sanityAssetId]

    const existing = await payload.find({
      collection: 'media',
      where: { legacySanityId: { equals: sanityAssetId } },
      limit: 1,
      overrideAccess: true,
    })
    if (existing.docs[0]) {
      mediaBySanityId[sanityAssetId] = existing.docs[0].id
      return existing.docs[0].id
    }

    const asset = assetById[sanityAssetId]
    const url = asset?.url || assetUrlFromRef(sanityAssetId)
    if (!url) {
      console.warn('missing asset url', sanityAssetId)
      return null
    }
    const { buf, contentType } = await download(url)
    const filename =
      asset?.originalFilename ||
      basename(new URL(url).pathname) ||
      `${sanityAssetId.replace(/[^a-z0-9.-]+/gi, '_')}.bin`

    const doc = await payload.create({
      collection: 'media',
      data: {
        alt: alt || filename,
        legacySanityId: sanityAssetId,
      },
      file: {
        data: buf,
        mimetype: asset?.mimeType || contentType,
        name: filename,
        size: buf.length,
      },
      overrideAccess: true,
    })
    mediaBySanityId[sanityAssetId] = doc.id
    return doc.id
  }

  // Site settings
  const site = docs.find((d) => d._type === 'siteSettings')
  const company = docs.find((d) => d._type === 'companyInfo')
  if (site) {
    const logoId = await ensureMedia(refId(site.logo), 'Logo')
    const seoImageId = await ensureMedia(refId(site.defaultSeo?.image), 'Default SEO image')
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        businessName: site.businessName,
        tagline: site.tagline,
        phone: site.phone || company?.phone,
        email: company?.email,
        address: {
          street: company?.address?.street || site.address?.street,
          city: company?.address?.city || site.address?.city,
          state: company?.address?.state || site.address?.state,
          zip: company?.address?.zip || site.address?.zip,
        },
        serviceAreas: (site.serviceAreas || []).map((name) => ({ name })),
        yearsInBusiness: site.yearsInBusiness ?? company?.yearsInBusiness,
        sisterCompanyBlurb: ptToLexical(site.sisterCompanyBlurb),
        logo: logoId || undefined,
        defaultSeo: {
          title: site.defaultSeo?.title,
          description: clip(site.defaultSeo?.description),
          image: seoImageId || undefined,
        },
      },
      overrideAccess: true,
      context: { disableRevalidate: true },
    })
    console.log('updated site-settings')
  }

  // Services
  for (const s of docs.filter((d) => d._type === 'service')) {
    const existing = await payload.find({
      collection: 'services',
      where: { legacySanityId: { equals: s._id } },
      limit: 1,
      overrideAccess: true,
    })
    const heroId = await ensureMedia(refId(s.heroImage), s.title)
    const seoImageId = await ensureMedia(refId(s.seo?.image), `${s.title} SEO`)
    const data = {
      title: s.title,
      slug: s.slug?.current || s.slug,
      summary: clip(s.summary),
      body: ptToLexical(s.body),
      heroImage: heroId || undefined,
      order: s.order ?? 0,
      featured: Boolean(s.featured),
      seo: {
        title: s.seo?.title,
        description: clip(s.seo?.description),
        image: seoImageId || undefined,
      },
      legacySanityId: s._id,
    }
    let id
    if (existing.docs[0]) {
      const updated = await payload.update({
        collection: 'services',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
      id = updated.id
    } else {
      const created = await payload.create({
        collection: 'services',
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
      id = created.id
    }
    serviceBySanityId[s._id] = id
  }
  console.log('services', Object.keys(serviceBySanityId).length)

  // Projects
  let projectCount = 0
  for (const p of docs.filter((d) => d._type === 'project')) {
    const existing = await payload.find({
      collection: 'projects',
      where: { legacySanityId: { equals: p._id } },
      limit: 1,
      overrideAccess: true,
    })
    const images = []
    for (const img of p.images || []) {
      const mid = await ensureMedia(refId(img), p.title)
      if (mid) images.push({ image: mid })
    }
    const data = {
      title: p.title,
      slug: p.slug?.current || p.slug,
      service: serviceBySanityId[refId(p.service)] || undefined,
      images,
      location: p.location,
      description: p.description,
      completedDate: p.completedDate,
      legacySanityId: p._id,
    }
    if (existing.docs[0]) {
      await payload.update({
        collection: 'projects',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    } else {
      await payload.create({
        collection: 'projects',
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    }
    projectCount++
  }
  console.log('projects', projectCount)

  // Posts (+ legacy blogPost)
  let postCount = 0
  for (const p of docs.filter((d) => d._type === 'post' || d._type === 'blogPost')) {
    const existing = await payload.find({
      collection: 'posts',
      where: { legacySanityId: { equals: p._id } },
      limit: 1,
      overrideAccess: true,
    })
    const coverRef = refId(p.coverImage) || refId(p.mainImage)
    const coverId = await ensureMedia(coverRef, p.title)
    const seoImageId = await ensureMedia(refId(p.seo?.image), `${p.title} SEO`)
    const slug =
      typeof p.slug === 'string' ? p.slug : p.slug?.current || String(p.title || 'post').toLowerCase().replace(/\s+/g, '-')
    const data = {
      title: p.title,
      slug,
      excerpt: clip(p.excerpt),
      body: ptToLexical(p.body),
      coverImage: coverId || undefined,
      category: p.category,
      publishedAt: p.publishedAt || p._createdAt,
      seo: {
        title: p.seo?.title,
        description: clip(p.seo?.description),
        image: seoImageId || undefined,
      },
      legacySanityId: p._id,
    }
    if (existing.docs[0]) {
      await payload.update({
        collection: 'posts',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    } else {
      await payload.create({
        collection: 'posts',
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    }
    postCount++
  }
  console.log('posts', postCount)

  // Testimonials
  for (const t of docs.filter((d) => d._type === 'testimonial')) {
    const existing = await payload.find({
      collection: 'testimonials',
      where: { legacySanityId: { equals: t._id } },
      limit: 1,
      overrideAccess: true,
    })
    const data = {
      authorName: t.authorName || t.customerName,
      location: t.location,
      rating: t.rating,
      quote: t.quote || t.testimonialText,
      relatedService: serviceBySanityId[refId(t.relatedService)] || undefined,
      featured: Boolean(t.featured),
      legacySanityId: t._id,
    }
    if (existing.docs[0]) {
      await payload.update({
        collection: 'testimonials',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    } else {
      await payload.create({
        collection: 'testimonials',
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    }
  }
  console.log('testimonials imported')

  // FAQs
  let faqCount = 0
  for (const f of docs.filter((d) => d._type === 'faq')) {
    const existing = await payload.find({
      collection: 'faqs',
      where: { legacySanityId: { equals: f._id } },
      limit: 1,
      overrideAccess: true,
    })
    const data = {
      question: f.question,
      answer: f.answer,
      order: f.order ?? 0,
      featured: Boolean(f.featured),
      legacySanityId: f._id,
    }
    if (existing.docs[0]) {
      await payload.update({
        collection: 'faqs',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    } else {
      await payload.create({
        collection: 'faqs',
        data,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    }
    faqCount++
  }
  console.log('faqs', faqCount)
  console.log('media cached', Object.keys(mediaBySanityId).length)
  console.log('import complete')
  process.exit(0)
}

main().catch((err) => {
  console.error('import failed', err)
  process.exit(1)
})
