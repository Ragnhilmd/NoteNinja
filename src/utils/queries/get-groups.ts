'use server';

import { createClient } from '@/utils/supabase/server';
import { Group, Profile } from '@/utils/supabase/types';

// Define the shape of a single group in the Supabase response
interface SupabaseGroupResponse {
  Groups: {
    id: string;
    name: string;
    description: string;
    created_at: string;
    created_by: string;
  };
  Profiles: {
    id: string;
    username: string;
  };
}

export async function getUserGroups(): Promise<Group[]> {
  const supabase = await createClient();
  
  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session?.user) {
      return [];
    }

    const { data, error } = await supabase
      .from('Members')
      .select(`
        Groups (
          id,
          name,
          description,
          created_at,
          created_by
        ),
        Profiles (
          id,
          username
        )
      `)
      .eq('profile_id', session.user.id);

    if (error) {
      console.error('Error fetching groups:', error);
      throw new Error(error.message);
    }

    // Transform the response to match our Group type
    const groups = (data as SupabaseGroupResponse[]).map((response) => ({
      id: response.Groups.id,
      name: response.Groups.name,
      description: response.Groups.description,
      created_at: new Date(response.Groups.created_at),
      created_by: response.Groups.created_by,
      // Add any other fields from your Group type that are needed
    }));

    return groups;
  } catch (error) {
    console.error('Unexpected error fetching groups:', error);
    return [];
  }
}

