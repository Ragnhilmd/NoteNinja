"use client"
import { Note } from '@/utils/supabase/types';
import { DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import React from 'react'
import { createClient } from '@/utils/supabase/client';
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { EditNoteForm } from "./forms/edit-note-form";
import { deleteNotes } from '@/utils/queries/delete-notes';
import { Button } from '@/components/ui/button';
import { Trash2, Pencil, Share } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { CommentArea } from "./comment-area";
import CommentDisplay from "./comment-display";


// interface NoteViewProps {
//   note: Note;
// }


export function NoteView({ note, refresh, closeDialog }: {note: Note; refresh: () => void; closeDialog: () => void} ) {
  const [userId, setUserId] = React.useState("");
  const [editDialogOpen, setEditDialogOpen] = React.useState(false);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(true);
  const supabase = createClient();

  React.useEffect(() => {
    async function fetchUserData() {
      
      const { data: authData, error: authError } = await supabase.auth.getUser();
  
      if (authError || !authData?.user?.id) {
        console.error("Authentication error:", authError);
        return;
      }

      setUserId(authData.user.id);

      const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("admin")
      .eq('id', authData.user.id)
      .single();

      if (profileError) {
        console.error("Error fetching user profile:", profileError);
        return;
      }

      setIsAdmin(profileData ? profileData.admin == true : false)
      
      
    }
    fetchUserData()
}, [supabase])

async function handleDelete(noteId:number) {
  try{
      await deleteNotes(noteId)
      //setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId.toString()));
      refresh()
      closeDialog()
  } catch (error) {
      console.error('Error deleting note (class-load-notes)', error);
  }
}

function handleShare(slug:string): void {
  const url = process.env.NEXT_PUBLIC_SITE_URL + "/notes/" + slug;
  navigator.clipboard.writeText(url)
    .then(() => {
      alert("Link copied to clipboard!");
    })
    .catch((err) => {
      console.error('Failed to copy link:', err);
      alert("Failed to copy link to clipboard");
    });
}

  return (
    
    <>
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogHeader>
        <div className='flex items-center gap-8'>
          <DialogTitle>{note.name}</DialogTitle>
          {note.publisher_id == userId ? (
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost">
                <Pencil />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle></DialogTitle>
              <EditNoteForm noteId={Number(note.id)} refresh={() => {
                refresh();
                setEditDialogOpen(false);
              }} />
            </DialogContent>
          </Dialog>
          ) : (<></>)}
          {note.publisher_id == userId || isAdmin ? (
            <>
              
              <Button variant="ghost" onClick={() => handleShare(note.slug)}>
                <Share />
              </Button>
              <Button variant="ghost" onClick={() => handleDelete(parseInt(note.id))}>
                <Trash2 />
              </Button>
            </>
          ) : (<span></span>)}
        </div>
        
        <DialogDescription>
          Created by {note.publisher}
        </DialogDescription>
      </DialogHeader>
      <div className="mt-4">
        <div className="prose max-w-none">
          <ScrollArea className='h-[150px]'>
            {note.content}
          </ScrollArea>
        </div>
      </div>
    </Dialog>
    <div className="mt-1">
      <p className="text-lg mb-1">Comments</p>
      <CommentArea className="max-w-md mt-1" note_id={note.id}/>
      <CommentDisplay noteId={note.id} />
    </div>
    </>
  );
}
