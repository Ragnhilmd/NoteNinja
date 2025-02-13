import { createClient } from '@/utils/supabase/server'
import Link from "next/link";
import { Button } from '@/components/ui/button';
import { redirect } from 'next/navigation'
import { checkAuth } from '@/utils/auth'
import Image from 'next/image';

export default async function PrivatePage() {
  const { profileData } = await checkAuth();
  const supabase = createClient();

  // Hent fag fra Supabase
  let subjects = [];
  let error = null;
  try {
    const { data, error: fetchError } = await (await supabase).from("subjects").select("*");
    subjects = data || [];
    error = fetchError;
  } catch (err) {
    error = err;
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white p-8">
      {/* Logo og overskrift */}
      <div className="text-center mb-8">
        <Image src="/logo.png" alt="NoteNinja" width={100} height={100} className="mx-auto" />
        <h1 className="text-4xl font-bold mt-4">Velkommen til <span className="text-blue-400">NoteNinja</span></h1>
        <p className="text-gray-400 mt-2">Del og oppdag akademiske ressurser enkelt.</p>
      </div>

      {/* Brukerinfo */}
      <div className="bg-gray-800 p-6 rounded-lg text-center text-white">
        <p className="text-lg">Hei, {profileData.fname} {profileData.lname}!</p>
        <form action="/api/logout" method="post" className="mt-4">
          <button type="submit" className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md text-white">Logg ut</button>
        </form>
        <div className="mt-4 flex justify-center gap-4">
          <Link href="/ChangeData">
            <Button variant="outline" className="text-black border-black">Rediger profil</Button>
          </Link>
          {profileData.admin && (
            <Link href="/classes">
              <Button variant="outline" className="text-black border-black">Opprett nytt fag</Button>
            </Link>
          )}
        </div>
      </div>

      {/* Fagoversikt */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Tilgjengelige fag</h2>
        {error ? (
          <p className="text-red-500">Kunne ikke laste inn fag.</p>
        ) : subjects.length === 0 ? (
          <p className="text-gray-400">Ingen fag tilgjengelige.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <div key={subject.id} className="bg-gray-700 p-4 rounded-lg text-black">
                <h3 className="text-xl font-semibold">{subject.title}</h3>
                <p className="text-gray-800 text-sm mt-1">{subject.description}</p>
                <p className="text-gray-600 text-xs mt-2">Notater: {subject.noteCount || 0}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


