'use server'

import { createClient } from "@/utils/supabase/server";
import { checkAuth } from "./auth";

export async function fetchFavouriteStatus(noteId: number): Promise<boolean> {
  const supabase = await createClient();

  try {
    const { userData } = await checkAuth();
    if (!userData?.user) {
      return false;
    }

    const { data, error } = await supabase
      .from("Favourites")
      .select("*")
      .eq("notes_id", noteId)
      .eq("profile_id", userData.user.id)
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
    const { userData } = await checkAuth();
    if (!userData?.user) {
      return false;
    }

    const { data: existing, error: fetchError } = await supabase
      .from("Favourites")
      .select("*")
      .eq("notes_id", noteId)
      .eq("profile_id", userData.user.id)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error('Error checking existing favourite:', fetchError);
      throw new Error(fetchError.message);
    }

    if (existing) {
      const { error: deleteError } = await supabase
        .from("Favourites")
        .delete()
        .eq("notes_id", noteId)
        .eq("profile_id", userData.user.id);

      if (deleteError) throw new Error(deleteError.message);
      return false;
    } else {
      const { error: insertError } = await supabase
        .from("Favourites")
        .insert({ notes_id: noteId, profile_id: userData.user.id });

      if (insertError) throw new Error(insertError.message);
      return true;
    }
  } catch (error) {
    console.error('Unexpected error toggling favourite:', error);
    return false;
  }
}



