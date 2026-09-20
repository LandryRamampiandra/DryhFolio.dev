import { useState } from 'react'
import Modal from '../Modal'
import AuthScreen from './AuthScreen'
import AdminScreen from './AdminScreen'

interface AdminModalProps {
  open: boolean
  onClose: () => void
}

type Stage = 'auth' | 'admin'

export default function AdminModal({ open, onClose }: AdminModalProps) {
  // Remonté à chaque ouverture via la `key` fournie par UpdateButton,
  // donc on démarre toujours sur l'écran d'authentification.
  const [stage, setStage] = useState<Stage>('auth')

  return (
    <Modal
      open={open}
      onClose={onClose}
      icon={stage === 'admin' ? 'admin_panel_settings' : 'lock'}
      title={stage === 'admin' ? 'Espace Admin — Contenu' : 'Authentification'}
      size={stage === 'admin' ? 'lg' : 'md'}
    >
      {stage === 'auth' ? (
        <AuthScreen onSuccess={() => setStage('admin')} />
      ) : (
        <AdminScreen onLogout={() => setStage('auth')} />
      )}
    </Modal>
  )
}