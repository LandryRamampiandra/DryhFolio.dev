import SectionHeader from './SectionHeader'
import { Icon } from './icons'
import { useData } from '../context/dataContext'
import type { Experience } from '../lib/types'

function ExperienceCard({ experience }: { experience: Experience }) {
  const chipClass =
    experience.chipKind === 'secondary'
      ? 'bg-secondary-container/40 text-secondary border border-secondary/20'
      : 'bg-surface-container text-on-surface-variant border border-white/10'

  return (
    <div className="glass-panel p-stack-lg rounded-2xl border border-white/10 hover:border-secondary/30 transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/10 pb-4 mb-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-headline text-xl text-on-background">
              {experience.title}
            </h3>
            <span
              className={`px-3 py-0.5 rounded-full font-code text-xs font-semibold ${chipClass}`}
            >
              {experience.chip}
            </span>
          </div>
          <p className="text-secondary font-body text-sm mt-1">
            {experience.subtitle}
          </p>
        </div>
        <div className="font-code text-xs text-on-surface-variant flex items-center gap-2">
          <Icon name="calendar_month" className="text-base" filled={false} />
          {experience.period}
        </div>
      </div>

      <p className="text-on-surface-variant font-body text-sm mb-4 leading-relaxed">
        {experience.description}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-xs font-body text-on-surface-variant">
        {experience.highlights.map((highlight) => (
          <div key={highlight} className="flex items-start gap-2">
            <Icon name="check_circle" className="text-secondary text-base" />
            <span>{highlight}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
        {experience.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 bg-surface-container rounded-md text-xs font-code text-secondary"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Experiences() {
  const { data } = useData()
  return (
    <section className="space-y-stack-md" id="experiences">
      <SectionHeader
        eyebrow="Parcours & Réalisations"
        title="Expériences Professionnelles"
        description="Un parcours polyvalent alliant développement web, mobile et desktop, intelligence artificielle et transmission de compétences."
      />
      <div className="space-y-stack-md">
        {data.experiences.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
    </section>
  )
}