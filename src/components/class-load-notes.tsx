"use client"

import * as React from "react"
import { Button } from '@/components/ui/button';
import { getNotesByClass } from '@/utils/queries/get-notes';
import { deleteNotes } from '@/utils/queries/delete-notes';
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { NoteView } from '@/components/note-view';
import { DialogTitle } from '@radix-ui/react-dialog';
import { createClient } from '@/utils/supabase/client';
import { Note } from '@/utils/supabase/types'
import { EditNoteForm } from "./forms/edit-note-form";
import FavouriteButtonWrapper from "./FavouriteButtonWrapper";


export default function LoadNotesByClass({ classId, refresh }: { classId: number, refresh: () => void}){

    const [notes, setNotes] = React.useState<Note[]>([]);
    const [userId, setUserId] = React.useState("");
    const [refreshKey, setRefreshKey] = React.useState(0);
    
    const refreshNotes = () => setRefreshKey((prev) => prev + 1);

    const supabase = createClient();

    React.useEffect(() => {
        async function fetchNotes() {
            try{
                const data = await getNotesByClass(classId);
                setNotes(data);
            } catch(error) {
                console.error("Error fetching notes", error)
            }
            
        }
        fetchNotes();
    }, [classId, refreshKey]);

      React.useEffect(() => {
        async function fetchUserData() {
          
          const { data: authData, error: authError } = await supabase.auth.getUser();
      
          if (authError || !authData?.user?.id) {
            console.error("Authentication error:", authError);
            return;
          }
    
          setUserId(authData.user.id);
          
          
        }
        fetchUserData()
    }, [supabase])

    async function handleDelete(noteId:number) {
        try{
            await deleteNotes(noteId)
            setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId.toString()));
            refresh()
        } catch (error) {
            console.error('Error deleting note (class-load-notes)', error);
        }
    }


    return(<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notes.length > 0 ? (
          notes.map((note) => (
            <div key={note.id} className="bg-card p-6 rounded-lg border shadow-lg relative">
            {/* Favorittknapp i øvre høyre hjørne */}
            <div className="absolute top-2 right-2">
              <FavouriteButtonWrapper noteId={Number(note.id)} />
            </div>
              <h3 className="text-xl font-semibold mb-2">{note.name}</h3>
              <p className="text-gray-600 mb-4">{note.content}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  By {note.publisher}
                </span>
                {note.publisher_id == userId ? (
                    <div>
                       <Dialog>
                                            <DialogTrigger asChild>
                                              <Button variant="outline">
                                                Edit
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                              <DialogTitle></DialogTitle>
                                              <EditNoteForm noteId={Number(note.id)} refresh={refreshNotes} key={refreshKey}/>
                                            </DialogContent>
                                          </Dialog>
                      <Button variant="destructive" onClick={() => handleDelete(parseInt(note.id))}>Delete</Button>
                    </div>
                ) : (<span></span>)}
                <Dialog>
                  <DialogTrigger asChild>
                  <Button variant="outline">
                    <DialogTitle>
                    View Note
                    </DialogTitle>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <NoteView note={note} />
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-2">No notes found for this class.</p>
        )}
      </div>)
}
