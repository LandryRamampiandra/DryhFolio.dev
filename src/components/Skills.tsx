import SectionHeader from './SectionHeader'
import {
  Icon,
  ReactIcon,
  BracketsIcon,
  WaveIcon,
  DesignIcon,
  NodeIcon,
  PythonIcon,
  JavaIcon,
  PhpIcon,
  PhoneIcon,
  MonitorIcon,
  OfflineIcon,
  BoxIcon,
  DbIcon,
  NoSqlIcon,
  ServerIcon,
  AgileIcon,
} from './icons'
import { useData } from '../context/dataContext'
import type { Skill } from '../lib/types'

const skillIcons = {
  react: ReactIcon,
  brackets: BracketsIcon,
  wave: WaveIcon,
  design: DesignIcon,
  node: NodeIcon,
  python: PythonIcon,
  java: JavaIcon,
  php: PhpIcon,
  phone: PhoneIcon,
  monitor: MonitorIcon,
  offline: OfflineIcon,
  box: BoxIcon,
  db: DbIcon,
  nosql: NoSqlIcon,
  server: ServerIcon,
  agile: AgileIcon,
} as const

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="glass-panel p-stack-md rounded-xl hover:scale-[1.02] transition-transform duration-300 flex flex-col justify-between space-y-4">
      <div>
        <div className="text-secondary mb-3 flex items-center gap-2">
          <Icon name={skill.icon} className="text-3xl" />
          <h3 className="font-headline text-base text-on-background">
            {skill.title}
          </h3>
        </div>
        <p className="text-xs text-on-surface-variant mb-4 font-body">
          {skill.description}
        </p>
        <ul className="space-y-2 font-code text-xs text-on-surface-variant">
          {skill.items.map((item) => {
            const ItemIcon = skillIcons[item.icon]
            return (
              <li key={item.label} className="flex items-center gap-2">
                <ItemIcon />
                {item.label}
              </li>
            )
          })}
        </ul>
      </div>
      <div className="flex flex-wrap gap-1 pt-2 border-t border-white/5">
        {skill.badges.map((badge) => (
          <span
            key={badge}
            className="bg-surface-container px-2 py-0.5 rounded text-[11px] font-code text-on-surface-variant"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const { data } = useData()
  return (
    <section className="space-y-stack-md" id="competences">
      <SectionHeader
        eyebrow="Stack & Savoir-faire"
        title="Expertise Technique"
        description="Un ensemble de technologies éprouvées pour concevoir des systèmes modulaires, pérennes et hautement maintenables."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {data.skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </section>
  )
}