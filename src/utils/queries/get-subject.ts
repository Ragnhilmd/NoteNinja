'use server';

import { createClient } from '@/utils/supabase/server';

export async function getSubjects(limit?: number) {
  const supabase = await createClient();

  const limitValue = limit ?? 9;
  try {
    const { data, error } = await supabase
      .from('Classes')
      .select('id, name, class_code, description, icon, icon, active')
      .limit(limitValue);

    if (error) {
      console.error('Error fetching subjects:', error);
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error('Unexpected error fetching subjects:', error);
    return [];
  }
}
