import { useEffect, useState } from 'react'
import { Card } from '@/components/ui'
import { ProfileEditForm } from '@/components/forms'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/context/ToastContext'
import { profileService } from '@/services/profileService'
import { formatDate } from '@/utils/formatters'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const toast = useToast()
  const [profile, setProfile] = useState(user?.profile || null)
  const [loading, setLoading] = useState(!user?.profile)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    profileService
      .getMyProfile()
      .then(({ data }) => {
        setProfile(data.profile)
        if (data.user) updateUser({ ...data.user, profile: data.profile })
      })
      .catch(() => toast.error('Could not load profile data'))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSave = async (formData) => {
    setSaving(true)
    try {
      const { data } = await profileService.updateProfile(formData)
      setProfile(data.profile)
      updateUser({ ...data.user, profile: data.profile })
      toast.success('Profile updated successfully')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="label-caps">Your data</p>
        <h2 className="heading-lg mt-1">Wellness profile</h2>
        <p className="body-muted mt-2">Edit the same details from onboarding anytime.</p>
      </div>

      <Card title="Account" className="!p-5">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-cream-300/70">Name</dt>
            <dd className="font-medium text-cream-50">{user?.name}</dd>
          </div>
          <div>
            <dt className="text-cream-300/70">Email</dt>
            <dd className="font-medium text-cream-50">{user?.email}</dd>
          </div>
          <div>
            <dt className="text-cream-300/70">Dosha</dt>
            <dd className="font-medium text-emerald-400">{user?.dosha || 'Not assessed'}</dd>
          </div>
          <div>
            <dt className="text-cream-300/70">Member since</dt>
            <dd className="text-cream-50">{user?.created_at ? formatDate(user.created_at) : '—'}</dd>
          </div>
        </dl>
      </Card>

      <Card title="Wellness & lifestyle" subtitle="Updates apply to meal plans and recommendations">
        {loading ? (
          <p className="text-sm text-cream-300">Loading profile…</p>
        ) : (
          <ProfileEditForm profile={profile} onSave={handleSave} saving={saving} />
        )}
      </Card>
    </div>
  )
}
