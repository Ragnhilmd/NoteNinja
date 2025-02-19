// import { CreateNoteForm } from "@/components/forms/create-note-form"
// import { checkAuth } from "@/utils/queries/auth"
// import { redirect } from "next/navigation"

// export default async function Page() {
//   const { profileData } = await checkAuth()
//   if (!profileData.admin) {
//     redirect("/")
//   }

//   return (
//     <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
//       <div className="w-full max-w-sm">
//         <CreateNoteForm />
//       </div>
//     </div>
//   )
// }