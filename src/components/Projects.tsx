import SectionHeader from './SectionHeader'
import { Icon } from './icons'
import { projects, type Project } from '../data/profile'

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="glass-panel rounded-xl overflow-hidden border border-white/10 hover:border-secondary/40 transition-all flex flex-col justify-between group">
      <div className="p-stack-md space-y-3">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-0.5 bg-secondary-container/30 text-secondary border border-secondary/20 rounded-full font-code text-xs">
            {project.chip}
          </span>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="text-on-surface-variant hover:text-secondary transition-colors"
            >
              <Icon name="open_in_new" className="text-lg" filled={false} />
            </a>
          )}
        </div>
        <h3 className="font-headline text-lg text-on-background group-hover:text-secondary transition-colors">
          {project.title}
        </h3>
        <p className="font-body text-xs text-on-surface-variant leading-relaxed">
          {project.description}
        </p>
      </div>
      <div className="p-stack-md pt-0">
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-surface-container rounded-md text-xs font-code text-secondary flex items-center gap-1.5 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="space-y-stack-md" id="projets">
      <SectionHeader
        eyebrow="Portfolio & Réalisations"
        title="Projets Récents"
        description="Applications complètes développées pour le web, mobile et desktop, du cahier des charges à la mise en production."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}