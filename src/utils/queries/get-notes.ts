'use server';

import { createClient } from '@/utils/supabase/server';
import { Note } from '@/utils/supabase/types';
import { checkAuth } from './server-auth';

interface SupabaseNoteResponse {
    id: string;
    name: string;
    content: string;
    created_at: string;
    slug: string;
    publisher: string;
    profiles: {
        id: string;
        uname: string;
    }[];
}

export async function getNotesByClass(class_id: number): Promise<Note[]> {
    const supabase = await createClient();

    try {
        const { userData } = await checkAuth();
        if (!userData?.user) {
            return [];
        }

        const { data, error } = await supabase
            .from('ClassNotes')
            .select(`
                Notes (
                    id,
                    name,
                    content,
                    created_at,
                    slug,
                    publisher,
                    profiles!Notes_publisher_fkey (
                        id,
                        uname
                    )
                )
            `)
            .eq('class_id', class_id);  

        if (error) {
            console.error('Error fetching notes:', error);
            throw new Error(error.message);
        }

        //ignorer feilmelding
        const notes = (data as unknown as { Notes: SupabaseNoteResponse }[]).map((response) => ({
            id: response.Notes.id,
            name: response.Notes.name,
            content: response.Notes.content,
            slug: response.Notes.slug,
            created_at: new Date(response.Notes.created_at),
            publisher: response.Notes.profiles.uname, 
            publisher_id: response.Notes.profiles.id,
        }));
    
        return notes;
    } catch (error) {
        console.error('Unexpected error fetching notes:', error);
        return [];
    }
}

export async function getNoteById(note_id: string): Promise<Note | null> {
    const supabase = await createClient();

    try {
        const { userData } = await checkAuth();
        if (!userData?.user) {
            return null;
        }

        const { data, error } = await supabase
            .from('Notes')
            .select(`
                id,
                name,
                content,
                created_at,
                slug,
                publisher,
                profiles!Notes_publisher_fkey (
                    id,
                    uname
                )
            `)
            .eq('id', note_id)
            .single();

        if (error) {
            console.error('Error fetching note:', error);
            throw new Error(error.message);
        }

        //ignorer feilmelding
        const note: Note = {
            id: data.id,
            name: data.name,
            content: data.content,
            created_at: new Date(data.created_at),
            publisher: data.profiles.uname,
            slug: data.slug,
        };

        return note;

    } catch (error) {
        console.error('Unexpected error fetching note:', error);
        return null;
    }
}


export async function getNoteBySlug(slug: string): Promise<Note | null> {
    const supabase = await createClient();
    try {
        const { data, error } = await supabase
            .from('Notes')
            .select(`
                id,
                name,
                content,
                created_at,
                slug,
                publisher,
                profiles!Notes_publisher_fkey (
                    id,
                    uname
                )
            `)
            .eq('slug', slug)
            .single();

        if (error) {
            console.error('Error fetching note:', error);
            throw new Error(error.message);
        }

        //ignorer feilmelding
        const note: Note = {
            id: data.id,
            name: data.name,
            content: data.content,
            created_at: new Date(data.created_at),
            publisher: data.profiles.uname,
            slug: data.slug,
        };

        return note;

    } catch (error) {
        console.error('Unexpected error fetching note:', error);
        return null;
    }
}

export async function getNotesByGroup(group_id: number): Promise<Note[]> {
    const supabase = await createClient();

    try {
        const { userData } = await checkAuth();
        if (!userData?.user) {
            return [];
        }

        const { data, error } = await supabase
            .from('GroupNotes')
            .select(`
                Notes (
                    id,
                    name,
                    content,
                    created_at,
                    publisher,
                    profiles!Notes_publisher_fkey (
                        id,
                        uname
                    )
                )
            `)
            .eq('group_id', group_id);

        if (error) {
            console.error('Error fetching notes:', error);
            throw new Error(error.message);
        }

        const notes = (data as unknown as { Notes: SupabaseNoteResponse }[]).map((response) => ({
            id: response.Notes.id,
            name: response.Notes.name,
            content: response.Notes.content,
            created_at: new Date(response.Notes.created_at),
            publisher: response.Notes.profiles.uname,
            publisher_id: response.Notes.profiles.id,
        }));

        return notes;
    } catch (error) {
        console.error('Unexpected error fetching notes:', error);
        return [];
    }
}