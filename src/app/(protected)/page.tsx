import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import Link from "next/link";
import { Button } from '@/components/ui/button';

export default async function PrivatePage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect('/login')
  }

  const handleLogout = async () => {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  return (
    <div>
      <p>Hello {data.user.email}</p>
      <form action={handleLogout}>
        <button type="submit">
          Logout
        </button>
        <Link href="/ChangeData">
            <Button variant="outline">
              edit profile
            </Button>
          </Link>
      </form>
    </div>
  )
}