import { useState } from 'react'
import { Icon } from '../icons'
import AdminModal from './AdminModal'

/**
 * Bouton flottant "Update" — ouvre la popup d'authentification
 * qui mène à l'espace admin.
 */
export default function UpdateButton() {
  const [open, setOpen] = useState(false)
  // Incrémentée à chaque ouverture pour remonter la modale (→ écran de
  // connexion à chaque fois), sans setState dans un effet.
  const [session, setSession] = useState(0)

  const openModal = () => {
    setSession((s) => s + 1)
    setOpen(true)
  }

  return (
    <>
      <button
        onClick={openModal}
        className="fixed bottom-8 left-8 z-50 glass-panel rounded-full px-5 py-3 font-headline text-label-caps flex items-center gap-2 text-on-surface hover:bg-surface-container-high hover:border-secondary/40 transition-colors shadow-lg shadow-black/40"
      >
        <Icon name="update" className="text-lg text-secondary" />
        Update
      </button>
      <AdminModal
        key={session}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  )
}