import { createClient } from '@/utils/supabase/server'
import Link from "next/link";
import { Button } from '@/components/ui/button';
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
    <div className="bg-[#0D1117] text-gray-300 min-h-screen flex flex-col items-center">
      <main className="p-8 max-w-5xl w-full">
        <section className="bg-[#161B22] p-6 rounded-lg border-2 border-[#4f5b62] shadow-lg mb-6">
          <h2 className="text-2xl font-semibold">Favoritter</h2>
          <p>Se dine favorittnotater her.</p>
        </section>

        <h2 className="text-3xl font-semibold mb-4">Velkommen til NoteNinja</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Matte 4D", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
            { title: "Fysikk", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
            { title: "ITGK", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          ].map((subject, index) => (
            <div
              key={index}
              className="bg-[#161B22] p-6 rounded-lg border-2 border-[#4f5b62] shadow-lg text-center"
            >
              <h3 className="text-2xl font-semibold">{subject.title}</h3>
              <p className="text-lg my-4">{subject.description}</p>
              <button className="bg-[#1F6FEB] text-white px-6 py-3 rounded-lg text-lg font-semibold cursor-pointer hover:bg-blue-600">
                Se notater
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <button className="bg-[#30363D] text-white px-6 py-3 rounded-lg text-lg font-semibold border-2 border-[#4f5b62] shadow-md hover:bg-[#58A6FF] hover:shadow-lg">
            Vis alle fag
          </button>
        </div>
      </main>
      <div>
        <p>Hello {profileData.fname} {profileData.lname}</p>
        <form action={handleLogout}>
          <button type="submit">
            Logout
          </button>
          <Link href="/ChangeData">
            <Button variant="outline">
              edit profile
            </Button>
          </Link>
          {profileData.admin && (
            <Link href="/classes">
              <Button variant="outline">
                Create a new class
              </Button>
            </Link>
          )}
        </form>
      </div>
    </div>
  )
}