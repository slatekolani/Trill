import { Link, usePage } from '@inertiajs/react'

const practiceAreaLinks = [
    { label: 'Corporate & Commercial Law',    href: '/practice-areas/corporate-commercial' },
    { label: 'Dispute Resolution',            href: '/practice-areas/dispute-resolution' },
    { label: 'Employment & Labour Law',       href: '/practice-areas/employment-labour' },
    { label: 'Intellectual Property',         href: '/practice-areas/intellectual-property' },
    { label: 'Real Estate & Conveyancing',    href: '/practice-areas/real-estate' },
    { label: 'Taxation',                      href: '/practice-areas/taxation' },
    { label: 'Banking & Finance',             href: '/practice-areas/banking-finance' },
    { label: 'Immigration',                   href: '/practice-areas/immigration' },
    { label: 'Debt Recovery & Enforcement',   href: '/practice-areas/debt-recovery' },
    { label: 'Oil & Gas',                     href: '/practice-areas/oil-gas' },
]

export default function Footer() {
    const { contentBlocks = {}, navPracticeAreas = [] } = usePage<{
        contentBlocks?: Record<string, string>
        navPracticeAreas?: { label: string; href: string }[]
    }>().props
    const practiceLinks = navPracticeAreas.length ? navPracticeAreas.slice(0, 10) : practiceAreaLinks
    const phone = contentBlocks.site_phone ?? '+255 718 694 863'
    const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`
    const email = contentBlocks.site_email ?? 'info@trill.co.tz'
    const addressLines = (contentBlocks.site_address ?? '18th Floor, Rita Tower\nMkunyanga - Simu Street\nP.O. Box 5823\nDar-es-Salaam, Tanzania').split('\n')

    return (
        <footer className="bg-navy-950 text-navy-200">
            {/* Top accent */}
            <div className="h-0.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

            {/* Pre-footer CTA strip */}
            <div className="border-b border-white/10 bg-navy-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left">
                            <p className="mb-3 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400 md:justify-start">
                                <span className="hidden h-px w-10 bg-gold-500 md:block" />
                                Start the Conversation
                            </p>
                            <h3 className="font-serif text-white text-2xl md:text-3xl font-medium mb-2">
                                {contentBlocks.footer_cta_title ?? 'Ready to Work with Us?'}
                            </h3>
                            <p className="text-navy-200/80 text-sm leading-6">
                                {contentBlocks.footer_cta_text ?? 'Our specialist advocates are ready to help. Get in touch today.'}
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                            <Link
                                href="/book-consultation"
                                className="inline-flex items-center justify-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-medium px-8 py-3.5 transition-colors text-xs uppercase tracking-[0.16em]"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                                Book a Consultation
                            </Link>
                            <a
                                href={phoneHref}
                                className="inline-flex items-center justify-center gap-2.5 border border-white/25 text-white hover:border-gold-400 hover:text-gold-300 font-medium px-8 py-3.5 transition-colors text-xs uppercase tracking-[0.16em]"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                {phone}
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main footer grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

                    {/* Brand column — 2 cols */}
                    <div className="lg:col-span-2">
                        <div className="mb-6 inline-flex bg-gold-50 px-4 py-3">
                            <img
                                src="/Logo/trill_logo.png"
                                alt="Trill & Associates Advocates"
                                className="h-16 w-auto object-contain"
                            />
                        </div>
                        <p className="text-sm leading-7 text-navy-200/85 mb-3 max-w-md">
                            {contentBlocks.footer_about ?? 'A modern Tanzanian law firm providing strategic, practical, and commercially sound legal solutions to businesses, institutions, investors, and private clients.'}
                        </p>
                        <p className="text-xs leading-6 text-navy-300/80 mb-7 max-w-md">
                            {contentBlocks.footer_license ?? 'Licensed Notaries Public & Commissioners for Oath. Members of the Tanganyika Law Society.'}
                        </p>
                        {/* Social */}
                        <div className="flex gap-3">
                            <a href="https://facebook.com/trilladvocates" target="_blank" rel="noopener noreferrer"
                                className="w-9 h-9 border border-white/20 text-navy-200 flex items-center justify-center hover:border-gold-400 hover:text-gold-300 transition-colors duration-300"
                                aria-label="Facebook">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                            </a>
                            <a href="https://twitter.com/trilladvocates" target="_blank" rel="noopener noreferrer"
                                className="w-9 h-9 border border-white/20 text-navy-200 flex items-center justify-center hover:border-gold-400 hover:text-gold-300 transition-colors duration-300"
                                aria-label="X / Twitter">
                                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 1200 1227"><path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z"/></svg>
                            </a>
                            <a href="https://linkedin.com/company/trilladvocates" target="_blank" rel="noopener noreferrer"
                                className="w-9 h-9 border border-white/20 text-navy-200 flex items-center justify-center hover:border-gold-400 hover:text-gold-300 transition-colors duration-300"
                                aria-label="LinkedIn">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-serif text-base font-medium mb-6">
                            Quick Links
                            <span className="mt-3 block h-px w-10 bg-gold-500" />
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: 'Home',              href: '/'                  },
                                { label: 'About the Firm',    href: '/about'             },
                                { label: 'Our Team',          href: '/team'              },
                                { label: 'Practice Areas',    href: '/practice-areas'    },
                                { label: 'Legal Insights',    href: '/insights'          },
                                { label: 'Contact Us',        href: '/contact'           },
                                { label: 'Book a Consultation', href: '/book-consultation' },
                            ].map(link => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-navy-200/85 hover:text-gold-300 transition-colors duration-300 flex items-center gap-2">
                                        <span className="text-gold-500">›</span> {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Practice Areas */}
                    <div>
                        <h4 className="text-white font-serif text-base font-medium mb-6">
                            Practice Areas
                            <span className="mt-3 block h-px w-10 bg-gold-500" />
                        </h4>
                        <ul className="space-y-2">
                            {practiceLinks.map(area => (
                                <li key={area.href}>
                                    <Link href={area.href} className="text-sm text-navy-200/85 hover:text-gold-300 transition-colors duration-300 flex items-start gap-2">
                                        <span className="text-gold-500 mt-0.5">›</span> {area.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/practice-areas" className="text-xs uppercase tracking-[0.14em] text-gold-400 hover:text-gold-300 transition-colors mt-2 block">
                                    View All 17 Areas →
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-serif text-base font-medium mb-6">
                            Contact
                            <span className="mt-3 block h-px w-10 bg-gold-500" />
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <svg className="w-4 h-4 text-gold-400 mt-1 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                </svg>
                                <span className="text-sm text-navy-200/85 leading-relaxed">
                                    {addressLines.map((line) => <span key={line}>{line}<br /></span>)}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-4 h-4 text-gold-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                                </svg>
                                <a href={phoneHref} className="text-sm text-navy-200/85 hover:text-gold-300 transition-colors">
                                    {phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-4 h-4 text-gold-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                                <a href={`mailto:${email}`} className="text-sm text-navy-200/85 hover:text-gold-300 transition-colors">
                                    {email}
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                                <span className="text-sm text-navy-200/85 leading-relaxed">
                                    {(contentBlocks.site_hours ?? 'Mon - Fri: 8:00 AM - 5:00 PM\nSat: 9:00 AM - 1:00 PM').split('\n').map((line) => <span key={line}>{line}<br /></span>)}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-navy-300/80">
                        &copy; {new Date().getFullYear()} Trill &amp; Associates Advocates. All Rights Reserved.
                    </p>
                    <div className="flex items-center gap-5 text-xs text-navy-200/80">
                        <Link href="/about" className="hover:text-gold-300 transition-colors">About</Link>
                        <Link href="/contact" className="hover:text-gold-300 transition-colors">Contact</Link>
                        <Link href="/insights" className="hover:text-gold-300 transition-colors">Legal Insights</Link>
                        <a
                            href="https://trill-practice-desk.faithfulcrayon256.chatgpt.site/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gold-300 transition-colors"
                        >
                            Staff Portal
                        </a>
                    </div>
                </div>
                <div className="pt-4 text-center">
                    <p className="text-xs text-navy-300/70">
                        Developed by{' '}
                        <a
                            href="https://nextbyte.co.tz/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gold-300 transition-colors"
                        >
                            NextByte ICT Solutions
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    )
}
