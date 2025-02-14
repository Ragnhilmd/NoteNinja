'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createSubject(formData: FormData) {
  try {
    const supabase = await createClient()

    const name = formData.get('name')
    const code = formData.get('code')
    const description = formData.get('description')
    const icon = formData.get('icon')

    if (!name || !code) {
      return { success: false, error: 'Missing required fields' }
    }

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
      if (error.code === '23505') { 
        return { success: false, error: 'Class already exists' }
      }
      return { success: false, error: 'Database error' }
    }

    revalidatePath('/', 'layout')
    return { success: true }
  
  } catch (error) {
    console.error('Create class error:', error)
    return { success: false, error: 'Unexpected error occurred' }
  }
}

