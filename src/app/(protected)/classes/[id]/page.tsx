import { Button } from '@/components/ui/button';
import Header from '@/components/header';
import Footer from "@/components/footer";
import { getNotesByClass } from '@/utils/queries/get-notes';
import { getSubjects } from '@/utils/queries/get-subject';
import { CreateNoteForm } from "@/components/forms/create-note-form"
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { notFound } from 'next/navigation';
import { NoteView } from '@/components/note-view';
import { DialogClose, DialogTitle } from '@radix-ui/react-dialog';



interface PageProps {
  params: {
    id: number;
  };
}

export default async function ClassNotesPage({ params }: PageProps) {
  const { id } = await params;

  // Validate the id parameter
  if (!id || isNaN(Number(id))) {
    console.error('Invalid class ID:', id);
    notFound();
  }

  // First check if the class exists
  const subjects = await getSubjects();
  const currentClass = subjects.find(subject => subject.id === Number(id));

  if (!currentClass) {
    console.error('Class not found:', id);
    notFound();
  }

  // Only fetch notes if we have a valid class
  const notes = await getNotesByClass(Number(id));


  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      <main className="p-8 max-w-5xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-semibold">{currentClass.name}</h2>
          <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline">
                          Create a new Note
                          </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogTitle></DialogTitle>
                        <CreateNoteForm classId={Number(id)}/>
                      </DialogContent>
                    </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notes.length > 0 ? (
            notes.map((note) => (
              <div key={note.id} className="bg-card p-6 rounded-lg border shadow-lg">
                <h3 className="text-xl font-semibold mb-2">{note.name}</h3>
                <p className="text-gray-600 mb-4">{note.content}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    By {note.publisher}
                  </span>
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
        </div>
      </main>
      <Footer />
    </div>
  );
}