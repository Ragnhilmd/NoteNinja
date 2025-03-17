"use client";

import { useState, useEffect } from "react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/utils/supabase/client";
import { 
  Dialog, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger, 
  DialogContent 
} from "@/components/ui/dialog";
import { createNote } from "@/utils/queries/create-note-group";

export function CreateNoteForm({ groupId, refresh }: { groupId: number; refresh: () => void }) {
  const [header, setHeader] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState("");
  const [open, setOpen] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    async function fetchUserData() {
      setLoading(true);

      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData?.user?.id) {
        console.error("Authentication error:", authError);
        setLoading(false);
        return;
      }

      setUserId(authData.user.id);
      setLoading(false);
    }
    fetchUserData();
  }, [supabase]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("header", header);
      formData.append("content", content);
      formData.append("userId", userId);
      formData.append("groupId", String(groupId)); 

      await createNote(formData);
      setOpen(false);

      setHeader("");
      setContent("");

      refresh();
    } catch (error) {
      console.error("Error creating note", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Create a new Note</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Note</DialogTitle>
            <DialogDescription>Fill in the details to create a new note</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <Label htmlFor="header">Note Header</Label>
              <Input 
                id="header" 
                required 
                value={header} 
                onChange={(e) => setHeader(e.target.value)} 
              />
            </div>
            <div>
              <Label htmlFor="content">Content</Label>
              <Textarea 
                id="content" 
                required 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
              />
            </div>
            <input type="hidden" name="userId" value={userId} />
            <input type="hidden" name="groupId" value={String(groupId)} />
            <Button type="submit" variant="outline" className="w-full" disabled={loading}>
              {loading ? "Publishing..." : "Publish Note"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
