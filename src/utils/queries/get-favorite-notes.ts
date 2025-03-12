'use server';

import { createClient } from "@/utils/supabase/server";
import { Note } from "@/utils/supabase/types";
import { checkAuth } from "./server-auth";

export async function getFavoriteNotes(): Promise<Note[]> {
  const supabase = await createClient();

  try {
    const { profileData } = await checkAuth();
    if (!profileData?.id) {
      console.warn("No profile ID found. Returning empty favorites.");
      return [];
    }

    const { data, error } = await supabase
      .from("Favorites")
      .select(`
        note_id,
        notes:Notes (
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
      .eq("profile_id", profileData.id);

    if (error) {
      console.error("Error fetching favorite notes:", error);
      throw new Error(error.message);
    }

    if (!data) {
      return [];
    }

    return data
      .filter(fav => fav.notes) // Ensure notes exist
      .map(fav.notes => ({
        id: notes.id,
        name: fav.notes.name,
        content: fav.notes.content,
        created_at: new Date(fav.notes.created_at),
        publisher: fav.notes.profiles?.uname || "Unknown",
        publisher_id: fav.notes.profiles?.id || null,
      }));
  } catch (error) {
    console.error("Unexpected error fetching favorite notes:", error);
    return [];
  }
}