import { Note } from '@/utils/supabase/types';
import { DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

interface NoteViewProps {
  note: Note;
}

export function NoteView({ note }: NoteViewProps) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>{note.name}</DialogTitle>
        <DialogDescription>
          Created by {note.publisher}
        </DialogDescription>
      </DialogHeader>
      <div className="mt-4">
        <div className="prose max-w-none">
          {note.content}
        </div>
      </div>
    </>
  );
}
