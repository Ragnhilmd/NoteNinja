'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createSubject(formData: FormData) {
  try {
    const supabase = await createClient()

    const name = formData.get('name')
    const code = formData.get('code')
    const description = formData.get('description')
    const icon = formData.get('icon')

    const data = {
      name: name as string,
      class_code: code as string,
      description: description as string || '',
      active: formData.get('active') === 'on',
      icon: icon as string || '',
    }

    const { error } = await supabase
      .from('Classes')
      .insert([data])

    if (error) {
      console.error('Database error:', error)
      redirect('/error')
    }

    revalidatePath('/', 'layout')
    redirect('/classes')
  
  } catch (error) {
    console.error('Create class error:', error)
    redirect('/error')
  }
}

