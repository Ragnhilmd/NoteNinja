'use server'

// import { createClient } from '@/utils/supabase/server'
// import { revalidatePath } from 'next/cache'
// import { redirect } from 'next/navigation'

export async function createClass(formData: FormData) {
  console.log('Creating class:', formData)
  // const supabase = await createClient()

  // const data = {
  //   name: formData.get('name') as string,
  //   description: formData.get('description') as string,
  //   active: formData.get('active') === 'on',
  //   icon: formData.get('icon') as string,
  // }

  // const { error } = await supabase
  //   .from('classes')
  //   .insert([data])


  // if (error) {
  //   redirect('/error')
  // }

  // revalidatePath('/', 'layout')
  // redirect('/')

}

