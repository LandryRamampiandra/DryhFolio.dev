import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col md:flex-row items-center justify-between gap-stack-lg min-h-[70vh]"
    >
      <div className="md:w-1/2 space-y-stack-md">
        <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-background">
          <span className="block text-4xl text-secondary mb-2 font-headline">
            {profile.name}
          </span>
          Développeur Full Stack <br />
          <span className="text-gradient">Web, Mobile &amp; Desktop</span>
        </h1>

        <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
          {profile.heroDescription}
        </p>

        <div className="flex flex-wrap gap-stack-sm pt-4">
          <a
            href="#projets"
            className="bg-gradient-btn text-white text-on-secondary px-8 py-3 rounded-lg font-headline text-label-caps hover:opacity-90 transition-opacity shadow-lg shadow-secondary-container/20"
          >
            Voir mes projets
          </a>
          <a
            href={profile.cvUrl}
            download
            className="text-white glass-panel text-on-background px-8 py-3 rounded-lg font-headline text-label-caps hover:bg-surface-container-high transition-colors"
          >
            Télécharger mon CV
          </a>
        </div>
      </div>

      <div className="md:w-1/2 w-full relative group">
        <div className="absolute inset-0 bg-secondary-container/20 rounded-xl blur-3xl group-hover:bg-secondary-container/30 transition-colors duration-500" />
        <img
          src={profile.heroImage}
          alt="Illustration de tableau de bord applicatif"
          className="relative z-10 w-full h-auto rounded-xl shadow-2xl shadow-black/50 border border-white/10 hover:scale-[1.02] transition-transform duration-500 object-cover aspect-[1.79]"
        />
      </div>
    </section>
  )
}