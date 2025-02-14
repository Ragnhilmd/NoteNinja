'use server';

import { createClient } from '@/utils/supabase/server';

export async function getSubjects() {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from('Classes')
      .select('name, class_code, description, icon');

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
