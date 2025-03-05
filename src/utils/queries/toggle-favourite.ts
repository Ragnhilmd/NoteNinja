'use server'

import { createClient } from "@/utils/supabase/server";
import { checkAuth } from "./server-auth";

export async function fetchFavouriteStatus(noteId: number): Promise<boolean> {
  const supabase = await createClient();

  try {
    const { profileData } = await checkAuth();
    if (!profileData?.id) {
      return false;
    }
    const { data, error } = await supabase
      .from("Favorites")
      .select("*")
      .eq("note_id", noteId)
      .eq("profile_id", profileData.id)
      .single();

    if (error && error.code !== "PGRST116") {
      console.error('Error fetching favourite status:', error);
      throw new Error(error.message);
    }

    return !!data;
  } catch (error) {
    console.error('Unexpected error fetching favourite status:', error);
    return false;
  }
}

export async function toggleFavourite(noteId: number): Promise<boolean> {
  const supabase = await createClient();

  try {
    const { profileData } = await checkAuth();
    if (!profileData?.id) {
      return false;
    }
    console.log(noteId, profileData.id)


    const { data: existing, error: fetchError } = await supabase
      .from("Favorites")
      .select("*")
      .eq("note_id", noteId)
      .eq("profile_id", profileData.id)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error('Error checking existing favourite:', fetchError);
      throw new Error(fetchError.message);
    }

    if (existing) {
      const { error: deleteError } = await supabase
        .from("Favorites")
        .delete()
        .eq("note_id", noteId)
        .eq("profile_id", profileData.id);

      if (deleteError) throw new Error(deleteError.message);
      return false;
    } else {
      const { error: insertError } = await supabase
        .from("Favorites")
        .insert({ note_id: noteId, profile_id: profileData.id });

      if (insertError) throw new Error(insertError.message);
      return true;
    }
  } catch (error) {
    console.error('Unexpected error toggling favourite:', error);
    return false;
  }
}



