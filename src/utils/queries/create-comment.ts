"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function createComment(commentContent: string, note_id: String) {
  const supabase = await createClient();

  try {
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

    const commentData = {
      note_id: note_id,
      created_at: new Date(),
      kommentar: commentContent,
      author: user.id,
    };

    const { data: newComment, error: commentError } = await supabase
      .from("Comments")
      .insert([commentData])
      .select("comment_ID");

    if (commentError) {
      console.error("Error inserting comment:", commentError);
      return null;
    }

    const comment_ID = newComment[0].comment_ID;

    const commentAuthorInsert = {
      comment_ID: comment_ID,
      author_ID: user.id,
    }

    const { error: commentAuthorError } = await supabase
      .from('CommentAuthor')
      .insert(commentAuthorInsert)

    if (commentAuthorError) {
      console.error(commentAuthorError)
    }
    revalidatePath('/comments')
    console.log("Inserted comment:", newComment);
  } catch (error) {
    console.error("Unexpected error fetching comments:", error);
    return [];
  }
}
