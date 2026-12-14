/**
 * One-shot: reset the Payload admin password from ADMIN_BOOTSTRAP_PASSWORD.
 * Loads DATABASE_URL / PAYLOAD_SECRET from .env.local when present.
 * Does not print secrets.
 */
import { readFileSync } from 'node:fs'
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

const adminEmail = process.env.ADMIN_EMAIL || 'admin@allseasonsmasonry.com'
const newPassword = process.env.ADMIN_BOOTSTRAP_PASSWORD || process.env.ADMIN_PASSWORD
if (!newPassword) {
  console.error('ADMIN_BOOTSTRAP_PASSWORD (or ADMIN_PASSWORD) is required')
  process.exit(1)
}

const { getPayload } = await import('payload')
const config = (await import(pathToFileURL(require.resolve('../src/payload.config.ts')).href)).default
const payload = await getPayload({ config })

const { docs } = await payload.find({
  collection: 'users',
  where: { email: { equals: adminEmail } },
  limit: 1,
  overrideAccess: true,
})

let user = docs[0]
if (!user) {
  user = await payload.create({
    collection: 'users',
    data: {
      email: adminEmail,
      password: newPassword,
      name: 'Site Admin',
      role: 'admin',
    },
    overrideAccess: true,
  })
  console.log('created admin user for', adminEmail)
} else {
  await payload.update({
    collection: 'users',
    id: user.id,
    data: { password: newPassword, role: 'admin' },
    overrideAccess: true,
  })
  console.log('reset password for', adminEmail)
}

process.exit(0)
   