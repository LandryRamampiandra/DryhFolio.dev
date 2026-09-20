import { profile } from '../data/profile'

const footerLinks = [
  { label: 'LinkedIn', href: profile.socials.linkedin.url },
  { label: 'Facebook', href: profile.socials.facebook.url },
  { label: 'GitHub', href: profile.socials.github.url },
  { label: 'Administration', href: '/admin' },
]

export default function Footer() {
  return (
    <footer className="w-full max-w-container-max mx-auto px-margin-mobile md:px-gutter flex flex-col md:flex-row justify-between items-center gap-stack-md bg-surface py-stack-lg border-t border-outline-variant">
      <div className="font-headline text-on-surface">{profile.brand}</div>
      <div className="font-body text-body-md text-on-surface-variant">
        © 2026 {profile.name}. Tous droits réservés.
      </div>
      <div className="flex gap-gutter font-headline text-label-caps">
        {footerLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="text-on-surface-variant hover:text-secondary transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  )
}