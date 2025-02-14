'use server';

import { createClient } from '@/utils/supabase/server';
import { Group } from '@/utils/supabase/types';
import { checkAuth } from './auth';

// Define the shape of a single group in the Supabase response
interface SupabaseGroupResponse {
  group: {
    id: string;
    name: string;
    description: string;
    created_at: string;
    created_by: string;
  };
}

export async function getUserGroups(): Promise<Group[]> {
  const supabase = await createClient();
  
  try {
    const { userData, profileData } = await checkAuth(); 
    if (!userData?.user) {
      return [];
    }

    const { data, error } = await supabase
      .from('Members')
      .select(`
        group:Groups (
          id,
          name,
          desc,
          created_at,
          created_by
        )
      `)
      .eq('profile_id', profileData.id);

    if (error) {
      console.error('Error fetching groups:', error);
      throw new Error(error.message);
    }

    // Transform the response to match our Group type
    const groups = (data as unknown as SupabaseGroupResponse[]).map((response) => ({
      id: response.group.id,
      name: response.group.name,
      description: response.group.description,
      created_at: new Date(response.group.created_at),
      created_by: response.group.created_by,
    }));

    return groups;
  } catch (error) {
    console.error('Unexpected error fetching groups:', error);
    return [];
  }
}