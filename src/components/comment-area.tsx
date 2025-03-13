import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

import React, { useState } from "react";
import { DialogTitle } from "@radix-ui/react-dialog";
import { createComment } from "@/utils/queries/create-comment";

interface CommentAreaProps {
  className?: string;
  note_id: String;
  comment_ID: number;
}

function CommentArea({ className, note_id, comment_ID }: CommentAreaProps) {
  // State to store the comment text
  const [comment, setComment] = useState("");

  // Update state when textarea content changes
  const handleChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    setComment(event.target.value);
  };

  // Handle submit button click
  const handleSubmit = () => {
    // Log the comment or handle it as needed
    console.log("Submitted comment:", comment);
    createComment(comment, note_id);

    // Clear the textarea after submission
    setComment("");
  };

  return (
    <div
      className={className}
      style={{ display: "flex", alignItems: "center" }}
    >
      <Textarea
        value={comment}
        onChange={handleChange}
        placeholder="Write your comment here..."
        rows={2}
        cols={30}
        style={{
          marginRight: "10px",
          border: "1px solid #ccc",
          padding: "5px",
          borderRadius: "4px",
        }}
      />
      <Button onClick={handleSubmit} variant="outline">
        <DialogTitle>Submit Comment</DialogTitle>
      </Button>
    </div>
  );
}

export { CommentArea };
