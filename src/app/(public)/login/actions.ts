'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  
  const { data: signUpData, error } = await supabase.auth.signUp({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  });
  
  if (error) {
    redirect('/error');
  }
  if (signUpData.user) {
    const { error: insertError } = await supabase
      .from('profiles')
      .insert({
        id: signUpData.user.id, // MUST match the auth user ID
        uname: formData.get('userName') as string,              
        fname: formData.get('firstName') as string,              
        lname: formData.get('lastName') as string,
        admin: formData.get('admin') === 'on',          
      });
  
    if (insertError) {
      redirect('/error');
    }
  }
  
  // then redirect
  revalidatePath('/', 'layout');
  redirect('/');

  revalidatePath('/', 'layout')
  redirect('/')
}