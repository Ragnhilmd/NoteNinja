import { ScrollArea } from "@radix-ui/react-scroll-area";
import { cn } from "@/lib/utils";

import { fetchComments } from "@/utils/queries/get-comments";
import React, { useEffect, useState } from "react";
import { Comment } from "@/utils/supabase/types";

interface CommentDisplayProps {
  noteId: string;
}

const CommentDisplay: React.FC<CommentDisplayProps> = ({ noteId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadComments = async (noteId: string) => {
      try {
        const fetchedComments = await fetchComments(noteId);

        const normalizedComments: Comment[] = fetchedComments.map((c: any) => ({
          comment_ID: c.comment_ID,
          created_at: new Date(c.created_at),
          kommentar: c.kommentar,
          note_id: c.note_id,
          author: c.author,
          // If profiles is an array, take the first element; otherwise use it as is.
          profiles: Array.isArray(c.profiles) ? c.profiles[0] : c.profiles,
        }));

        setComments(normalizedComments);
      } catch (error) {
        console.error("Failed to fetch comments:", error);
      } finally {
        setLoading(false);
      }
    };

    loadComments(noteId);
  }, [noteId]);

  if (loading) {
    return <div>Loading comments...</div>;
  }

  return (
    <ScrollArea className={"comment-display overflow-y-auto max-h-96"}>
      {comments.length > 0 ? (
        comments.map((comment) => (
          <div
            key={comment.comment_ID}
            className="bg-card p-6 rounded-lg border shadow-lg my-3"
          >
            <p>{comment.kommentar}</p>
            <small className={"pl-6"}>By - {comment.profiles.uname}</small>
          </div>
        ))
      ) : (
        <div>No comments yet.</div>
      )}
    </ScrollArea>
  );
};

export default CommentDisplay;
