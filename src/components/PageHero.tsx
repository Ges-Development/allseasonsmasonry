type PageHeroProps = {
  title: string;
  subtitle?: string | null;
  align?: 'center' | 'left';
  children?: React.ReactNode;
};

/** Charcoal title band used on OLD Sanity inner pages. */
export function PageHero({ title, subtitle, align = 'center', children }: PageHeroProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <section className="bg-brand-charcoal py-16 px-4 sm:px-6 lg:px-8">
      <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'mx-auto'}`}>
        {children}
        <h1 className={`text-4xl font-bold text-white ${children ? 'mt-4' : ''} ${alignClass}`}>{title}</h1>
        {subtitle ? <p className={`text-gray-300 text-lg mt-4 ${alignClass}`}>{subtitle}</p> : null}
      </div>
    </section>
  );
}
