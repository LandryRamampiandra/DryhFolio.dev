import { Icon } from './icons'
import { profile, contactLinks, socialCards } from '../data/profile'

export default function Contact() {
  return (
    <section className="space-y-stack-md" id="contact">
      <div className="glass-panel p-stack-lg rounded-2xl border border-secondary/20 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-stack-lg items-center relative z-10">
          <div className="space-y-4">
            <div>
              <span className="text-secondary font-headline text-label-caps">
                Restons en contact
              </span>
              <h2 className="font-headline text-headline-md text-on-background mt-1">
                Discutons de vos projets
              </h2>
            </div>
            <p className="font-body text-on-surface-variant leading-relaxed">
              Que ce soit pour une opportunité d'embauche (CDI), une
              collaboration technique ou une mission freelance, n'hésitez pas à
              me contacter directement. Je réponds sous 24h ouvrées.
            </p>

            <div className="space-y-3 pt-2">
              {contactLinks.map((link) => (
                <div
                  key={link.kind}
                  className="flex items-center gap-3 text-on-surface font-body text-sm"
                >
                  <span className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-secondary border border-white/10">
                    <Icon name={link.icon} className="text-lg" />
                  </span>
                  <div>
                    <div className="text-xs text-on-surface-variant font-code">
                      {link.kind}
                    </div>
                    {link.href ? (
                      <a
                        href={link.href}
                        className={link.href.startsWith('mailto:') ? 'text-secondary hover:underline' : 'hover:text-secondary transition-colors'}
                      >
                        {link.value}
                      </a>
                    ) : (
                      <div>{link.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-3 text-on-surface font-body text-sm">
                <span className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-secondary border border-white/10">
                  <Icon name="translate" className="text-lg" filled={false} />
                </span>
                <div>
                  <div className="text-xs text-on-surface-variant font-code">
                    Langues
                  </div>
                  <div>{profile.languages.join(' · ')}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-on-surface font-body text-sm">
                <span className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-secondary border border-white/10">
                  <Icon name="sports_basketball" className="text-lg" filled={false} />
                </span>
                <div>
                  <div className="text-xs text-on-surface-variant font-code">
                    Loisirs
                  </div>
                  <div>{profile.hobbies.slice(0, 3).join(' · ')}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel bg-surface-container-low/70 p-stack-md rounded-xl border border-white/10 space-y-4">
            <h3 className="font-headline text-lg text-on-background flex items-center gap-2">
              <Icon name="send" className="text-secondary" /> Action Directe
              &amp; Liens Réseau
            </h3>
            <p className="text-xs text-on-surface-variant font-body">
              Retrouvez mon profil professionnel ou échangeons directement sur
              vos besoins techniques :
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {socialCards.map((social) => (
                <a
                  key={social.title}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 bg-surface-container hover:bg-surface-variant border border-white/5 rounded-lg transition-colors"
                >
                  <Icon name={social.icon} className="text-secondary text-2xl" />
                  <div>
                    <div className="font-headline text-sm text-on-background">
                      {social.title}
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      {social.subtitle}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="bg-gradient-btn text-white text-on-secondary px-6 py-3 rounded-lg font-headline text-label-caps text-center hover:opacity-90 transition-opacity shadow-lg shadow-secondary-container/20 flex items-center justify-center gap-2"
              >
                <Icon name="mail" className="text-white text-base" /> Envoyer un message
                direct
              </a>
              <a
                href={profile.cvUrl}
                download
                className="text-white glass-panel text-on-surface px-6 py-2.5 rounded-lg font-headline text-label-caps text-xs text-center hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2"
              >
                <Icon name="download" className="text-base" /> Télécharger la
                version PDF du CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}