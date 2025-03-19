'use server';

import { createClient } from '@/utils/supabase/server';
import { Group } from '@/utils/supabase/types';
import { checkAuth } from './server-auth';

interface SupabaseGroupResponse {
  group: {
    id: string;
    name: string;
    description: string;
    created_at: string;
    created_by: string;
  };
}

interface SupabaseGroupResponse2 {

    id: string;
    name: string;
    description: string;
    created_at: string;
    created_by: string;

}

export async function getUserGroups(limit?: number): Promise<Group[]> {
  const supabase = await createClient();
  
  try {
    const { userData, profileData } = await checkAuth(); 
    if (!userData?.user) {
      return [];
    }
    const limitValue = limit ?? 9; 

    if(profileData.admin == false){
      const { data, error } = await supabase
      .from('Members')
      .select(`
        group:Groups (
          id,
          name,
          description,
          created_at,
          created_by
        )
      `)
      .eq('profile_id', profileData.id)
      .limit(limitValue);

    if (error) {
      console.error('Error fetching groups:', error);
      throw new Error(error.message);
    }

    const groups = (data as unknown as SupabaseGroupResponse[]).map((response) => ({
      id: response.group.id,
      name: response.group.name,
      description: response.group.description,
      created_at: new Date(response.group.created_at),
      created_by: response.group.created_by,
      
    }));

    return groups
    }else{
      const { data, error } = await supabase
      .from("Groups")
      .select(`
          id,
          name,
          description,
          created_at,
          created_by
      `)

      if (error) {
        console.error('Error fetching groups:', error);
        throw new Error(error.message);
      }

      const groups = (data as unknown as SupabaseGroupResponse2[]).map((response) => ({
        id: response.id,
        name: response.name,
        description: response.description,
        created_at: new Date(response.created_at),
        created_by: response.created_by,
        
      }));

      return groups
    }
    


  } catch (error) {
    console.error('Unexpected error fetching groups:', error);
    return [];
  }
}

export async function getGroupById(groupId: number): Promise<Group | null> {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from('Groups')
      .select(`
        id,
        name,
        description,
        created_at,
        created_by
      `)
      .eq('id', groupId)
      .single();

    if (error) {
      console.error('Error fetching group:', error);
      throw new Error(error.message);
    }

    if (!data) {
      return null;
    }

    const group: Group = {
      id: data.id,
      name: data.name,
      description: data.description,
      created_at: new Date(data.created_at),
      created_by: data.created_by,
    };

    return group;
  } catch (error) {
    console.error('Unexpected error fetching group:', error);
    return null;
  }
} 