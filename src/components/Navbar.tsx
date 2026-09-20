import { profile, navLinks } from '../data/profile'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-gutter py-4 backdrop-blur-xl bg-primary-container/60 border-b border-white/10">
      <a
        href="#hero"
        className="font-headline text-primary text-xl tracking-tighter font-bold"
      >
        {profile.brand}
      </a>

      <div className="hidden md:flex gap-gutter items-center font-headline text-label-caps">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-on-surface-variant hover:text-on-surface transition-colors hover:opacity-80"
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href={profile.cvUrl}
        download
        className="bg-gradient-btn text-white text-on-secondary px-6 py-2 rounded-full font-headline text-label-caps hover:opacity-90 transition-opacity"
      >
        Télécharger CV
      </a>
    </nav>
  )
}