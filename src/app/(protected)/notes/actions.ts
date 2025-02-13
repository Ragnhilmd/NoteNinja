'use server'

import { createClient } from '@/utils/supabase/server'
import { UUID } from 'crypto'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createNote(formData: FormData) {
    console.log('Creating note:', formData)

      const supabase = await createClient()

  const data = {
    name: formData.get('header') as string,
    content: formData.get('content') as string,
    publisher: formData.get('userId') as UUID
  }

  const { error } = await supabase
    .from('Notes')
    .insert([data])


  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}