"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createNote } from "@/app/(protected)/notes/actions"
import { createClient } from '@/utils/supabase/client';


export function CreateNoteForm() {
  const [header, setHeader] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false); // Control loading state
  const [userId, setUserId] = useState("");


  const supabase = createClient();

  // Fetch user data on mount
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
      setLoading(false)
      
      
    }
    fetchUserData()
}, [supabase])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create New Note</CardTitle>
        <CardDescription>Fill in the details to create a new note</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={createNote}>
          <div className="w-full flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Note Header</Label>
              <Input
                id="header"
                name="header"
                type="text"
                required
                value={header}
                onChange={(e) => setHeader(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                name="content"
                required
                className="h-48"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <input
      type="hidden"
      name="userId"
      value={userId}
    />
            <div>
              <Button
                type="submit"
                variant="outline"
                className="w-full"
                disabled={loading} // Disable button while loading
              >
                {loading ? "Publishing..." : "Publish Note"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
