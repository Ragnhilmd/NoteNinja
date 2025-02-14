'use server';

import { createClient } from '@/utils/supabase/server';
import { Note } from '@/utils/supabase/types';
import { checkAuth } from './auth';

interface SupabaseNoteResponse {
    id: string;
    name: string;
    content: string;
    created_at: string;
    publisher: string;
    profiles: {
        id: string;
        uname: string;
    };
}

export async function getNotesByClass(class_id: string): Promise<Note[]> {
    const supabase = await createClient();

    try {
        const { userData } = await checkAuth();
        if (!userData?.user) {
            return [];
        }

        const { data, error } = await supabase
            .from('Notes')
            .select(`
                id,
                name,
                content,
                created_at,
                publisher,
                profiles!Notes_publisher_fkey (
                    id,
                    uname
                )
            `)
            .eq('id', class_id);  

        if (error) {
            console.error('Error fetching notes:', error);
            throw new Error(error.message);
        }

        const notes = (data as unknown as SupabaseNoteResponse[]).map((response) => ({
            id: response.id,
            name: response.name,
            content: response.content,
            created_at: new Date(response.created_at),
            publisher: response.profiles.uname, 
        }));
    
        return notes;
    } catch (error) {
        console.error('Unexpected error fetching notes:', error);
        return [];
    }
}