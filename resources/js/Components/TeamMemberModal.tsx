import { useEffect } from 'react'

interface Education { degree: string; institution: string }

export interface TeamMember {
    id:             string
    name:           string
    role:           string
    bio:            string
    avatar_url:     string | null
    initials:       string
    email:          string | null
    languages:      string[]
    practice_areas: string[]
    education:      Education[]
    memberships:    string[]
}

interface Props {
    member: TeamMember | null
    onClose: () => void
}

export default function TeamMemberModal({ member, onClose }: Props) {
    useEffect(() => {
        if (!member) return

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }

        document.addEventListener('keydown', onKeyDown)
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.body.style.overflow = previousOverflow
        }
    }, [member, onClose])

    if (!member) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-label={member.name}>
            <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm animate-fade-in" onClick={onClose} />

            <div
                className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-y-auto bg-white shadow-2xl animate-fade-in-up sm:flex-row"
                style={{ animationDuration: '0.35s' }}
            >
                <button
                    onClick={onClose}
                    aria-label="Close"
                    type="button"
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-800 shadow-md transition-colors hover:bg-gold-100 hover:text-navy-950"
                >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Photo */}
                <div className="relative h-56 flex-shrink-0 bg-navy-600 sm:h-auto sm:w-64">
                    {member.avatar_url ? (
                        <img src={member.avatar_url} alt={member.name} className="h-full w-full object-cover" />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-600 to-navy-800">
                            <span className="font-serif text-5xl font-bold text-white">{member.initials}</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent sm:bg-gradient-to-r" />
                </div>

                {/* Details */}
                <div className="p-7 sm:p-10">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">{member.role}</p>
                    <h2 className="mb-4 font-serif text-2xl font-bold text-navy-950 sm:text-3xl">{member.name}</h2>

                    {member.languages.length > 0 && (
                        <div className="mb-6 flex flex-wrap gap-1.5">
                            {member.languages.map((lang) => (
                                <span key={lang} className="rounded-full border border-gold-200 bg-gold-50 px-2.5 py-1 text-xs text-gold-800">
                                    {lang}
                                </span>
                            ))}
                        </div>
                    )}

                    <p className="mb-7 leading-relaxed text-gray-600">{member.bio}</p>

                    {member.practice_areas.length > 0 && (
                        <div className="mb-6">
                            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">Core Practice Areas</p>
                            <div className="flex flex-wrap gap-1.5">
                                {member.practice_areas.map((area) => (
                                    <span key={area} className="rounded-full border border-navy-100 bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-800">
                                        {area}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="grid gap-6 sm:grid-cols-2">
                        {member.education.length > 0 && (
                            <div>
                                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">Qualifications</p>
                                {member.education.map((edu, i) => (
                                    <p key={i} className="mb-1 flex items-start gap-1.5 text-sm text-gray-600">
                                        <span className="mt-0.5 text-gold-500">&rsaquo;</span>
                                        {edu.degree} &mdash; {edu.institution}
                                    </p>
                                ))}
                            </div>
                        )}

                        {member.memberships.length > 0 && (
                            <div>
                                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">Memberships</p>
                                {member.memberships.map((m) => (
                                    <p key={m} className="mb-1 flex items-start gap-1.5 text-sm text-gray-600">
                                        <span className="mt-0.5 text-gold-500">&rsaquo;</span> {m}
                                    </p>
                                ))}
                            </div>
                        )}
                    </div>

                    {member.email && (
                        <a
                            href={`mailto:${member.email}`}
                            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-950 transition-colors hover:text-gold-700"
                        >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            {member.email}
                        </a>
                    )}
                </div>
            </div>
        </div>
    )
}
