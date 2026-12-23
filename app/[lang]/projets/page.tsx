import PageHero from '@/components/PageHero'
import ProjectCard from '@/components/ProjectCard'
import { projects, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({ title: ui((await params).lang as Lang).projectsTitle })

export default async function Projects({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  return (
    <>
      <PageHero title={t.projectsTitle} lead={t.projectsLead} />
      <section className="band">
        <div className="wrap cards">
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} lang={lang} feature={i === 0} as="h2" />)}
        </div>
      </section>
    </>
  )
}
