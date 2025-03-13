"use server";

import { createClient } from "@/utils/supabase/server";

export async function fetchComments(note_id: string) {
  const supabase = await createClient();

  try {
    // (Optional) Check for authenticated user if required
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError) {
      console.error("Auth error:", authError);
      throw authError;
    }
    if (!user) {
      console.error("No user found");
      throw new Error("Not authenticated");
    }
    console.log("Authenticated user:", user.id);

    // Fetch comments from the "Comments" table filtered by note_id
    const { data, error } = await supabase
      .from('Comments')
      .select(`
        comment_ID,
        created_at,
        kommentar,
        note_id,
        author,
        profiles ( 
          id, 
          uname 
        )
      `)
      .eq('note_id', note_id) // Filter by note_id; remove this if you want all comments.
      .order('created_at', { ascending: false }); // Optional ordering by creation date

    if (error) {
      console.error("Error fetching comments:", error);
      return [];
    }

    console.log("Fetched comments:", data);
    return data;
  } catch (error) {
    console.error("Unexpected error fetching comments:", error);
    return [];
  }
}
