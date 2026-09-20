import SectionHeader from './SectionHeader'
import { Icon } from './icons'
import { useData } from '../context/dataContext'
import type { Education } from '../lib/types'

function EducationCard({ item }: { item: Education }) {
  return (
    <div className="glass-panel p-stack-lg rounded-2xl border border-secondary/20 relative overflow-hidden flex flex-col justify-between space-y-4 hover:border-secondary/40 transition-all">
      <div className="absolute top-0 right-0 px-4 py-1 bg-secondary-container/40 text-secondary text-xs font-code rounded-bl-xl border-l border-b border-secondary/20">
        {item.badge}
      </div>
      <div>
        <div className="flex items-center gap-2 text-secondary mb-2">
          <Icon name={item.icon} className="text-2xl" />
          <span className="font-code text-xs uppercase tracking-wider">
            {item.kind}
          </span>
          {item.period && (
            <span className="ml-auto flex items-center gap-1.5 text-xs text-on-surface-variant font-code normal-case tracking-normal">
              <Icon name="calendar_month" className="text-sm" filled={false} />
              {item.period}
            </span>
          )}
        </div>
        <h3 className="font-headline text-xl text-on-background mb-2">
          {item.title}
        </h3>
        <p className="font-body text-sm text-on-surface-variant mb-4 leading-relaxed">
          {item.description}
        </p>
        <ul className="space-y-2 font-code text-xs text-on-surface-variant">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
      <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-on-surface-variant font-code">
        <span>{item.footerLeft}</span>
        <span className="text-secondary font-semibold">{item.footerRight}</span>
      </div>
    </div>
  )
}

export default function Education() {
  const { data } = useData()
  return (
    <section className="space-y-stack-md" id="education">
      <SectionHeader
        eyebrow="Diplômes & Certifications"
        title="Éducation & Formations"
        description="Bases académiques solides et apprentissage continu des technologies de pointe."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {data.education.map((item) => (
          <EducationCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}