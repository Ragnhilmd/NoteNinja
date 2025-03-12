'use server';

import { createClient } from '@/utils/supabase/server';
import { checkAuth } from './server-auth';

export async function deleteNotes(noteId: number): Promise<void> {
    const supabase = await createClient()

    try {
        const { userData } = await checkAuth();
        if (!userData?.user) {
            return;
        }
        const { error } = await supabase
            .from('Notes')
            .delete()
            .eq('id', noteId);  

        if (error) {
            console.error('Error deleting notes:', error);
            throw new Error(error.message);
        }
    
        return;
    } catch (error) {
        console.error('Unexpected error deleting notes:', error);
        return;
    }
}