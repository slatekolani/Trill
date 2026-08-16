import { Link } from '@inertiajs/react'

export interface PublicMembership {
    id: string
    name: string
    acronym: string | null
    description: string | null
    url: string | null
    logo_url: string | null
}

interface Props {
    memberships: PublicMembership[]
    variant?: 'light' | 'white'
    showCta?: boolean
    ctaHref?: string
    ctaLabel?: string
    layout?: 'grid' | 'badges' | 'directory'
}

export default function MembershipsSection({
    memberships,
    variant = 'light',
    showCta = true,
    ctaHref = '/memberships',
    ctaLabel = 'View All Memberships',
    layout = 'grid',
}: Props) {
    if (memberships.length === 0) return null

    if (layout === 'directory') {
        return (
            <section id="memberships" className={`py-20 ${variant === 'white' ? 'bg-white' : 'bg-gold-50'}`}>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="divide-y divide-gold-200 border-y border-gold-200">
                        {memberships.map((membership, index) => {
                            const row = (
                                <div className="group grid grid-cols-1 items-center gap-6 px-2 py-10 transition-colors duration-300 hover:bg-gold-50 sm:grid-cols-[3.5rem_5rem_1fr] sm:gap-8 lg:grid-cols-[3.5rem_5rem_1fr_auto]">
                                    <span className="font-serif text-4xl font-semibold text-gold-200 transition-colors duration-300 group-hover:text-gold-400">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-300 bg-gold-50 text-base font-bold tracking-wider text-navy-600 transition-all duration-300 group-hover:border-gold-400 group-hover:bg-white">
                                        {membership.logo_url ? (
                                            <img src={membership.logo_url} alt={`${membership.name} logo`} className="h-full w-full rounded-full object-contain p-3" />
                                        ) : (
                                            membership.acronym || membership.name.slice(0, 2).toUpperCase()
                                        )}
                                    </div>

                                    <div>
                                        <h3 className="font-serif text-2xl font-semibold leading-snug text-navy-950 transition-colors group-hover:text-gold-700">
                                            {membership.name}
                                        </h3>
                                        {membership.description && (
                                            <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-500">{membership.description}</p>
                                        )}
                                    </div>

                                    {membership.url && (
                                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-gold-600 transition-transform duration-300 group-hover:translate-x-1">
                                            Visit Body
                                            <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5H21m0 0v7.5m0-7.5L10.5 15M6 6h3.75M6 18h12" />
                                            </svg>
                                        </span>
                                    )}
                                </div>
                            )

                            return membership.url ? (
                                <a key={membership.id} href={membership.url} target="_blank" rel="noreferrer" className="block">
                                    {row}
                                </a>
                            ) : (
                                <div key={membership.id}>{row}</div>
                            )
                        })}
                    </div>

                    {showCta && (
                        <div className="mt-10">
                            <Link href={ctaHref} className="btn-outline text-navy-600">
                                {ctaLabel}
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        )
    }

    if (layout === 'badges') {
        return (
            <section id="memberships" className={`relative overflow-hidden py-24 ${variant === 'white' ? 'bg-white' : 'bg-gold-50'} border-y border-gold-100`}>
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.35]"
                    style={{
                        backgroundImage: 'radial-gradient(circle, rgba(184,145,74,0.18) 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                    }}
                />
                <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="mx-auto mb-5 inline-flex items-center gap-2 border border-gold-300 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-700">
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Professional Standing
                        </span>
                        <h2 className="section-title">Memberships &amp; Affiliations</h2>
                        <p className="mt-5 text-lg leading-8 text-gray-500">
                            Recognised by the institutions that define ethical practice, continuing legal development, and responsible advocacy across the region.
                        </p>
                    </div>

                    <div className="mt-16 flex flex-wrap items-stretch justify-center gap-8">
                        {memberships.map((membership, index) => {
                            const card = (
                                <div
                                    className="group relative flex h-full w-64 animate-fade-in-up flex-col items-center overflow-hidden border border-gold-200 bg-white px-7 py-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-gold-400 hover:shadow-[0_28px_60px_-20px_rgba(184,145,74,0.45)]"
                                    style={{ animationDelay: `${index * 0.12}s`, animationFillMode: 'both' }}
                                >
                                    <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-transparent transition-colors duration-500 group-hover:border-gold-400" />
                                    <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-transparent transition-colors duration-500 group-hover:border-gold-400" />

                                    <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-gold-300 bg-gold-50 text-lg font-bold tracking-wider text-navy-600 transition-all duration-500 group-hover:scale-110 group-hover:border-gold-400 group-hover:shadow-[0_0_0_6px_rgba(184,145,74,0.14)]">
                                        {membership.logo_url ? (
                                            <img src={membership.logo_url} alt={`${membership.name} logo`} className="h-full w-full rounded-full object-contain p-3" />
                                        ) : (
                                            membership.acronym || membership.name.slice(0, 2).toUpperCase()
                                        )}
                                    </div>

                                    <h3 className="font-serif text-lg font-semibold leading-snug text-navy-950 transition-colors group-hover:text-gold-700">
                                        {membership.name}
                                    </h3>

                                    {membership.description && (
                                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">{membership.description}</p>
                                    )}

                                    {membership.url && (
                                        <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600">
                                            Visit Body
                                            <svg className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5H21m0 0v7.5m0-7.5L10.5 15M6 6h3.75M6 18h12" />
                                            </svg>
                                        </span>
                                    )}
                                </div>
                            )

                            return membership.url ? (
                                <a key={membership.id} href={membership.url} target="_blank" rel="noreferrer" className="block">
                                    {card}
                                </a>
                            ) : (
                                <div key={membership.id}>{card}</div>
                            )
                        })}
                    </div>

                    {showCta && (
                        <div className="mt-14 text-center">
                            <Link href={ctaHref} className="btn-outline text-navy-600">
                                {ctaLabel}
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        )
    }

    return (
        <section id="memberships" className={`py-20 ${variant === 'white' ? 'bg-white' : 'bg-gold-50'} border-y border-gold-100`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
                    <div>
                        <p className="text-gold-700 text-sm tracking-[0.24em] uppercase font-medium mb-4">Professional Standing</p>
                        <h2 className="section-title">Memberships &amp; Affiliations</h2>
                        <span className="signature-rule mt-5 block" />
                    </div>
                    <p className="text-gray-500 max-w-3xl text-lg leading-8 lg:justify-self-end">
                        The firm and its advocates maintain professional connections with recognised legal bodies and institutions that support ethical practice, continuing professional development, and responsible advocacy.
                    </p>
                </div>

                <div className="grid gap-0 border-l border-t border-gold-200 sm:grid-cols-2 lg:grid-cols-3">
                    {memberships.map((membership) => {
                        const content = (
                            <div className="group relative min-h-[230px] border-b border-r border-gold-200 bg-white p-7 transition-colors duration-300 hover:bg-gold-50">
                                <div className="mb-6 flex h-16 w-20 items-center justify-center border border-gold-300 bg-white text-sm font-bold tracking-wider text-navy-600">
                                    {membership.logo_url ? (
                                        <img src={membership.logo_url} alt={`${membership.name} logo`} className="h-full w-full object-contain p-2" />
                                    ) : (
                                        membership.acronym || membership.name.slice(0, 2).toUpperCase()
                                    )}
                                </div>
                                <h3 className="font-serif text-xl font-semibold leading-snug text-navy-950 group-hover:text-gold-700 transition-colors">
                                    {membership.name}
                                </h3>
                                {membership.description && (
                                    <p className="mt-4 text-sm leading-7 text-gray-500">{membership.description}</p>
                                )}
                                {membership.url && (
                                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-gold-600">
                                        Visit Body
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5H21m0 0v7.5m0-7.5L10.5 15M6 6h3.75M6 18h12" />
                                        </svg>
                                    </span>
                                )}
                            </div>
                        )

                        return membership.url ? (
                            <a key={membership.id} href={membership.url} target="_blank" rel="noreferrer" className="block">
                                {content}
                            </a>
                        ) : (
                            <div key={membership.id}>{content}</div>
                        )
                    })}
                </div>

                {showCta && (
                    <div className="mt-10">
                        <Link href={ctaHref} className="btn-outline text-navy-600">
                            {ctaLabel}
                        </Link>
                    </div>
                )}
            </div>
        </section>
    )
}
