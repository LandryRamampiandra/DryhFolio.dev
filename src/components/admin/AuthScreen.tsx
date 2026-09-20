import { useState } from 'react'
import { Icon } from '../icons'
import { ADMIN_PASSWORD } from '../../lib/store'

interface AuthScreenProps {
  onSuccess: () => void
}

export default function AuthScreen({ onSuccess }: AuthScreenProps) {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setError('')
      onSuccess()
    } else {
      setError('Mot de passe incorrect. Réessayez.')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center text-center gap-2 pt-2">
        <span className="w-14 h-14 rounded-2xl bg-secondary-container/30 border border-secondary/20 flex items-center justify-center text-secondary">
          <Icon name="lock" className="text-3xl" />
        </span>
        <div>
          <p className="font-headline text-base text-on-background">
            Accès sécurisé
          </p>
          <p className="text-xs text-on-surface-variant font-body">
            Entrez le mot de passe administrateur pour modifier le contenu du
            portfolio.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block">
          <span className="block text-xs font-code text-on-surface-variant mb-1">
            Mot de passe
          </span>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              placeholder="••••••••"
              autoFocus
              className="w-full bg-surface-container border border-white/10 rounded-lg px-3 py-2.5 pr-10 text-sm text-on-background placeholder:text-on-surface-variant/50 focus:outline-none focus:border-secondary/50 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors"
            >
              <Icon name={show ? 'visibility_off' : 'visibility'} filled={false} />
            </button>
          </div>
        </label>

        {error && (
          <p className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
            <Icon name="error" className="text-sm" filled={false} />
            {error}
          </p>
        )}

        <button
          type="submit"
          className=" text-white w-full bg-gradient-btn text-on-secondary px-6 py-2.5 rounded-lg font-headline text-label-caps hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <Icon name="key" className="text-base" /> Accéder à l'espace admin
        </button>
      </form>

      {/*<p className="text-[11px] text-on-surface-variant/70 text-center font-code">
        Démo : mot de passe par défaut « admin123 »
      </p>*/}
    </div>
  )
}