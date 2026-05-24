import { useState } from 'react'
import { Modal } from '@/components/modals'
import { Button, Input } from '@/components/ui'
import { useToast } from '@/context/ToastContext'
import { validateEmail } from '@/utils/validation'

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const toast = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validateEmail(email)
    if (err) {
      setError(err)
      return
    }
    toast.info('Password reset link feature coming soon. Contact support@nutriveda.com')
    onClose()
    setEmail('')
    setError('')
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reset your password">
      <p className="mb-4 text-sm text-cream-300">
        Enter your email and we&apos;ll send you a link to reset your password.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')
          }}
          error={error}
          placeholder="you@example.com"
        />
        <Button type="submit" className="w-full" glow>
          Send reset link
        </Button>
      </form>
    </Modal>
  )
}
