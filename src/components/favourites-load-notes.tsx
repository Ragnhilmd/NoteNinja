"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { NoteView } from "@/components/note-view";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Note } from "@/utils/supabase/types";
import FavouriteButton from "./favorite-button";
import { getFavoriteNotes } from "@/utils/queries/get-favorite-notes";
import { ScrollArea } from "@/components/ui/scroll-area";

interface LoadNotesByFavouritesProps {
    initialNotes?: Note[];
    refresh?: () => void;
}

export default function LoadNotesByFavourites({ initialNotes = [], refresh }: LoadNotesByFavouritesProps) {
    const [notes, setNotes] = React.useState<Note[]>(initialNotes);
    const [openNoteId, setOpenNoteId] = React.useState<number | null>(null);
    const [isLoading, setIsLoading] = React.useState(initialNotes.length === 0);
    const hasFetched = React.useRef(false);

    const fetchNotes = React.useCallback(async () => {
        try {
            setIsLoading(true);
            const data = await getFavoriteNotes();

            if (data.length > 0) {
                setNotes(data);
            } else {
                setNotes([]); 
            }
        } catch (error) {
            console.error("Error fetching notes", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    React.useEffect(() => {
        if (initialNotes.length === 0 && !hasFetched.current) {
            hasFetched.current = true;
            fetchNotes();
        }
    }, [initialNotes, fetchNotes, refresh]); 

    if (isLoading) {
        return (
            <div className="w-full h-[300px] border rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">Loading favorites...</p>
            </div>
        );
    }

    return (
        <div className="w-full h-[300px] border rounded-md">
            <ScrollArea className="h-full w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                    {notes.length > 0 ? (
                        notes.map((note) => (
                            <div key={note.id} className="bg-card p-6 rounded-lg border shadow-lg relative">
                                <div className="absolute top-2 right-2">
                                    <FavouriteButton noteId={Number(note.id)} onToggle={fetchNotes} />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{note.name}</h3>
                                <p className="text-gray-600 mb-4 truncate">
                                    {note.content.length > 100 ? note.content.slice(0, 100) + "..." : note.content}
                                </p>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-500">By {note.publisher}</span>
                                    <Dialog open={openNoteId === Number(note.id)} onOpenChange={(isOpen) => setOpenNoteId(isOpen ? Number(note.id) : null)}>
                                        <DialogTrigger asChild>
                                            <Button variant="outline">
                                                <DialogTitle>View Note</DialogTitle>
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-4xl">
                                            <NoteView note={note} refresh={fetchNotes} closeDialog={() => setOpenNoteId(null)} />
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full">
                            <p className="text-center text-gray-500">You have no favorite notes yet.</p>
                            <Button variant="outline" className="mt-4" onClick={fetchNotes}>
                                Refresh
                            </Button>
                        </div>
                    )}
                </div>
            </ScrollArea>
        </div>
    );
}
