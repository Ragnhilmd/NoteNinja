'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../supabase/client'
import { User } from '@supabase/supabase-js'

const supabase = createClient()

export default function useAuth() {
  const [user, setUser] = useState<User>()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: userData, error: userError } = await supabase.auth.getUser()

        if (userError || !userData?.user) {
          router.push('/login')
          return
        }

        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userData.user.id)
          .single()

        if (profileError || !profileData) {
          console.log(profileError)
          router.push('/login')
          return
        }

        setUser(userData.user)
        setProfile(profileData)
      } catch (error) {
        console.error('Auth check failed:', error)
        router.push('/login')
      } finally {
        setLoading(true)
      }
    }

    if (typeof window !== 'undefined') {
      checkAuth()
    }
  }, [router])

  return { user, profile, loading }
}