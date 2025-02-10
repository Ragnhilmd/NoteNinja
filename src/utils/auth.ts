import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function checkAuth() {
  const supabase = await createClient()
  const { data: userData, error: userError } = await supabase.auth.getUser()
  
  if (userError || !userData?.user) {
    redirect('/login')
  }

  const { data: profileData, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userData.user.id)
    .single()

  if (profileError || !profileData) {
    console.log(profileError)
    redirect('/login')
  }

  return { userData, profileData }
}
