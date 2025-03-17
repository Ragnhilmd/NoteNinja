'use server';

import { createClient } from "@/utils/supabase/server";
import { Note } from "@/utils/supabase/types";
import { checkAuth } from "./server-auth";

interface FavoriteNote {
  note_id: number;
  notes: {
    id: number;
    name: string;
    content: string;
    slug: string;
    created_at: string;
    publisher: string;
    profiles: {
      id: string;
      uname: string;
    } | null;
  };
}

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
          slug,
          created_at,
          publisher,
          profiles!Notes_publisher_fkey (
            id,
            uname
          )
        )
      `)
      .eq("profile_id", profileData.id) as { data: FavoriteNote[] | null, error: Error | null };

    if (error) {
      console.error("Error fetching favorite notes:", error);
      throw new Error(error.message);
    }

    if (!data) {
      return [];
    }

    return data
      .filter((fav): fav is FavoriteNote => fav.notes !== null)
      .map(fav => ({
        id: fav.notes.id.toString(),
        name: fav.notes.name,
        slug: fav.notes.slug,
        content: fav.notes.content,
        created_at: new Date(fav.notes.created_at),
        publisher: fav.notes.profiles?.uname || "Unknown",
      }));
  } catch (error) {
    console.error("Unexpected error fetching favorite notes:", error);
    return [];
  }
}