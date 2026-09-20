import { Icon } from './icons'
import { profile, aboutFeatures } from '../data/profile'

export default function About() {
  return (
    <section className="space-y-stack-md" id="a-propos">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-code text-xs text-emerald-300">
              {profile.availability}
            </span>
          </div>
          <h2 className="font-headline text-headline-md text-on-background">
            Résumé &amp; Vision Professionnelle
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full font-code text-xs flex items-center gap-1.5">
            <Icon name="home_work" className="text-sm" /> Télétravail / Hybride
          </span>
          <span className="px-3 py-1 bg-surface-container text-on-surface-variant border border-white/10 rounded-full font-code text-xs flex items-center gap-1.5">
            <Icon name="location_on" className="text-sm" /> {profile.location}
          </span>
        </div>
      </div>

      <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
        Développeur Full Stack polyvalent en <strong>JavaScript, Python et
        Java</strong>, spécialisé dans la conception d'applications robustes sur
        le <strong>Web (React, Node.js), Mobile (React Native) et Desktop
        (Electron.js)</strong>. Passionné par l'ingénierie logicielle et
        l'intelligence artificielle, j'interviens de bout en bout : modélisation
        de bases de données, architecture d'APIs, interfaces soignées et
        intégration d'assistants intelligents.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md pt-2">
        {aboutFeatures.map((feature) => (
          <div
            key={feature.title}
            className="bg-surface-container/60 border border-white/5 p-4 rounded-xl space-y-2"
          >
            <div className="flex items-center gap-2 text-secondary font-headline text-base">
              <Icon name={feature.icon} className="text-xl" />
              <span>{feature.title}</span>
            </div>
            <p className="font-body text-sm text-on-surface-variant">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}