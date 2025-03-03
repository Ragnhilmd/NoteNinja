import { createClient } from "@/utils/supabase/server";

export async function fetchFavouriteStatus(noteId: number, userId: string): Promise<boolean> {
  const supabase = await createClient();

  try {
    const { data, error } =  await supabase
      .from("Favourites")
      .select("*")
      .eq("notes_id", noteId)
      .eq("profile_id", userId)
      .single();

    if (error && error.code !== "PGRST116") {
      console.error("[Server] Error fetching favourite status:", error);
      throw error;
    }

    return !!data;
  } catch (error) {
    console.error("[Server] Unexpected error in fetchFavouriteStatus:", error);
    return false;
  }
}

export async function toggleFavourite(noteId: number, userId: string): Promise<boolean> {
  const supabase = await createClient();

  try {
    const { data:existing, error: fetchError } = await supabase
      .from("Favourites")
      .select("*")
      .eq("notes_id", noteId)
      .eq("profile_id", userId)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("[Server] Error checking existing favourite:", fetchError);
      throw fetchError;
    }

    if (existing) {
      const { error: deleteError } =  await supabase
        .from("Favourites")
        .delete()
        .eq("notes_id", noteId)
        .eq("profile_id", userId);

      if (deleteError) throw deleteError;
      return false;
    } else {
      const { error: insertError } = await supabase
        .from("Favourites")
        .insert({ notes_id: noteId, profile_id: userId });

      if (insertError) throw insertError;
      return true;
    }
  } catch (error) {
    console.error("[Server] Error in toggleFavourite:", error);
    throw error;
  }
}



