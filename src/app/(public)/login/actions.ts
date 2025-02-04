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

  try {
    // Log the form data for debugging
    const formDataValues = {
      email: formData.get('email'),
      password: formData.get('password'),
      userName: formData.get('userName'),
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      admin: formData.get('admin'),
    };
    console.log('Step 1: Form data received:', {
      ...formDataValues,
      password: formDataValues.password ? '[REDACTED]' : null
    });

    // Step 2: Sign up with Supabase Auth
    console.log('Step 2: Attempting to sign up user with Supabase Auth...');
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
      }
    });
    
    if (signUpError) {
      console.error('Step 2 Failed: Auth signup error:', signUpError);
      throw new Error(signUpError.message);
    }
    console.log('Step 2 Success: User signed up with Auth');

    if (!signUpData?.user?.id) {
      console.error('Step 3 Failed: No user ID returned from signup');
      throw new Error('No user data returned after signup');
    }
    console.log('Step 3 Success: Got user ID:', signUpData.user.id);

    // Step 4: Insert into profiles table
    console.log('Step 4: Attempting to create profile...');
    const profileData = {
      id: signUpData.user.id,
      uname: formData.get('userName') as string,              
      fname: formData.get('firstName') as string,              
      lname: formData.get('lastName') as string,
      admin: formData.get('admin') === 'on',          
    };
    console.log('Profile data to insert:', profileData);

    const { error: insertError } = await supabase
      .from('profiles')
      .insert(profileData);

    if (insertError) {
      console.error('Step 4 Failed: Profile creation error:', insertError);
      throw new Error(insertError.message);
    }
    console.log('Step 4 Success: Profile created');

    console.log('All steps completed successfully, redirecting to confirmation page');
    redirect('/auth/confirm-email');
  } catch (error) {
    if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
      // This is a normal redirect, not an error
      throw error;
    }
    console.error('Unexpected error during signup:', error);
    redirect('/error?message=' + encodeURIComponent(error instanceof Error ? error.message : 'An unexpected error occurred'));
  }
}