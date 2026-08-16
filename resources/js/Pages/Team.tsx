import { useState } from 'react'
import { usePage } from '@inertiajs/react'
import MainLayout from '@/Layouts/MainLayout'
import Seo from '@/Components/Seo'
import PageHero from '@/Components/PageHero'
import TeamMemberModal, { TeamMember } from '@/Components/TeamMemberModal'
import { block } from '@/lib/content'

interface Props { members: TeamMember[] }

export default function Team({ members }: Props) {
    const { contentBlocks = {} } = usePage<{ contentBlocks?: Record<string, string> }>().props
    const [selected, setSelected] = useState<TeamMember | null>(null)

    return (
        <MainLayout>
            <Seo
                title="Our Team – Trill & Associates Advocates"
                description="Meet the experienced legal professionals at Trill & Associates Advocates. Our advocates bring deep expertise across all major practice areas in Tanzania and East Africa."
            />

            <PageHero
                eyebrow={block(contentBlocks, 'team_hero_eyebrow', 'The People')}
                title={block(contentBlocks, 'team_hero_heading', 'Our Legal')}
                accent={block(contentBlocks, 'team_hero_subheading', 'Team')}
                description={block(contentBlocks, 'team_hero_text', 'Meet the dedicated advocates and legal professionals behind Trill & Associates Advocates. Each brings deep expertise, commitment, and a client-first philosophy to every matter they handle.')}
                image={block(contentBlocks, 'team_hero_image', 'https://images.unsplash.com/photo-1573164574511-73c773193279?q=80&w=2338&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')}
                imageAlt="Professional legal team"
                current={block(contentBlocks, 'team_breadcrumb', 'Our Team')}
            />

            {/* ── TEAM GRID ── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <p className="text-gold-600 text-sm tracking-[0.3em] uppercase font-medium mb-4">Our Advocates</p>
                        <h2 className="section-title">Experienced. Dedicated. <span className="text-gold-500">Client-Focused.</span></h2>
                        <span className="block w-16 h-1 bg-gold-500 mx-auto mt-4 mb-6" />
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                            Our team of qualified advocates brings expertise across all practice areas,
                            ensuring you have the right specialist for every legal matter.
                        </p>
                    </div>

                    {members.length === 0 ? (
                        <p className="text-center text-gray-400 py-16">Team profiles coming soon.</p>
                    ) : (
                        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
                            {members.map((member, index) => (
                                <button
                                    key={member.id}
                                    type="button"
                                    onClick={() => setSelected(member)}
                                    className="group animate-fade-in-up text-left"
                                    style={{ animationDelay: `${index * 0.07}s`, animationFillMode: 'both' }}
                                >
                                    <div className="relative aspect-[4/5] overflow-hidden bg-gold-100">
                                        {member.avatar_url ? (
                                            <img
                                                src={member.avatar_url}
                                                alt={member.name}
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-gold-100">
                                                <span className="font-serif text-4xl font-bold text-navy-700">{member.initials}</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-x-0 bottom-0 h-[26%] origin-bottom scale-y-0 bg-gradient-to-t from-navy-950/85 to-transparent transition-transform duration-500 ease-out group-hover:scale-y-100" />
                                        <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/95 text-navy-950 opacity-0 shadow-lg transition-all duration-300 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                            </svg>
                                        </span>
                                    </div>

                                    <div className="pt-5">
                                        <h3 className="font-serif text-lg font-semibold leading-snug text-navy-950 transition-colors group-hover:text-gold-700">
                                            {member.name}
                                        </h3>
                                        <span className="mt-2 block h-px w-8 bg-gold-400 transition-all duration-300 group-hover:w-12" />
                                        <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-gold-600">
                                            {member.role}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <TeamMemberModal member={selected} onClose={() => setSelected(null)} />
        </MainLayout>
    )
}
