import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { checkAuth } from '@/utils/auth'

export default async function PrivatePage() {
  const { profileData } = await checkAuth()

  const handleLogout = async () => {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  return (
    <div>
      <p>Hello {profileData.fname} {profileData.lname}</p>
      <form action={handleLogout}>
        <button type="submit">
          Logout
        </button>
      </form>
    </div>
  )
}