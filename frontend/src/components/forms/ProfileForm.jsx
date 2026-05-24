import { Button, Input } from '@/components/ui'

export default function ProfileForm({ user, onSubmit }) {
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(Object.fromEntries(new FormData(e.target)))
      }}
    >
      <Input label="Full name" name="name" defaultValue={user?.name || ''} />
      <Input label="Email" name="email" type="email" defaultValue={user?.email || ''} disabled />
      <Input label="Dosha type" name="dosha" defaultValue={user?.dosha || 'Not assessed'} disabled />
      <Button type="submit">Save changes</Button>
    </form>
  )
}
