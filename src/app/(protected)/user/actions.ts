    'use server';

    import { revalidatePath } from 'next/cache';
    import { createClient } from '@/utils/supabase/server';
    import { redirect } from 'next/navigation';

    export async function updateUserProfile(formData: FormData) {
    const supabase = await createClient();

    try {
        // Get authenticated user
        console.log('Getting authenticated user... A1');
        const {
        data: { user },
        error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
        console.error('Authentication error:', authError);
        redirect('/error?message=You must be logged in to update your profile');
        }

        // Extract form data
        const updatedData = {
        uname: formData.get('userName') as string,
        fname: formData.get('firstName') as string,
        lname: formData.get('lastName') as string,
        admin: formData.get('admin')?.toString() === 'true', // Ensure boolean conversion
        };

        console.log('Updating user profile:', updatedData);

        // Update user profile in Supabase
        const { error: updateError } = await supabase
        .from('profiles')
        .update(updatedData)
        .eq('id', user.id); // Ensure the update is only for the logged-in user

        if (updateError) {
        console.error('Error updating profile:', updateError);
        throw new Error(updateError.message);
        }

        console.log('Profile updated successfully');
        revalidatePath('/profile'); // Revalidate cache if needed
        redirect('/profile'); // Redirect to profile page
    } catch (error) {
        console.error('Unexpected error:', error);
        redirect('/error?message=' + encodeURIComponent(error instanceof Error ? error.message : 'An unexpected error occurred'));
    }
    }
