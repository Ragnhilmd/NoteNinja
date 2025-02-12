import { redirect } from 'next/navigation'
import { checkAuth } from '@/utils/auth'

export default async function Page() {
    const { profileData } = await checkAuth()
    if (!profileData.admin) {
      redirect("/")
      return
    }
    
return (
<header className="bg-[#121416] w-full p-6 flex justify-between items-center text-4xl font-bold text-gray-300">
        <div className="ml-10">NoteNinja</div>
        <input
          type="text"
          className="bg-[#2e3236] text-white px-4 py-2 rounded-lg border-2 border-[#2e3236] w-1/4 text-lg"
          placeholder="Søk etter fag eller spesifikke notater..."
        />
        <div className="mr-10">👤</div>
      </header>
    )
}