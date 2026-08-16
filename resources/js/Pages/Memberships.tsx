import { usePage } from '@inertiajs/react'
import MainLayout from '@/Layouts/MainLayout'
import Seo from '@/Components/Seo'
import PageHero from '@/Components/PageHero'
import MembershipsSection, { PublicMembership } from '@/Components/MembershipsSection'
import { block } from '@/lib/content'

interface Props {
    memberships: PublicMembership[]
}

export default function Memberships({ memberships = [] }: Props) {
    const { contentBlocks = {} } = usePage<{ contentBlocks?: Record<string, string> }>().props

    return (
        <MainLayout>
            <Seo
                title="Memberships & Affiliations - Trill & Associates Advocates"
                description="Explore the professional memberships and affiliations held by Trill & Associates Advocates and its advocates."
            />

            <PageHero
                eyebrow={block(contentBlocks, 'memberships_hero_eyebrow', 'Professional Standing')}
                title={block(contentBlocks, 'memberships_hero_heading', 'Memberships')}
                accent={block(contentBlocks, 'memberships_hero_subheading', '& Affiliations')}
                description={block(contentBlocks, 'memberships_hero_text', 'Our professional memberships and institutional affiliations reflect our commitment to ethical practice, continuing legal development, and responsible advocacy.')}
                image={block(contentBlocks, 'memberships_hero_image', 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80')}
                imageAlt="Professional legal documents"
                current={block(contentBlocks, 'memberships_breadcrumb', 'Memberships')}
            />

            <MembershipsSection memberships={memberships} variant="white" showCta={false} layout="directory" />
        </MainLayout>
    )
}
