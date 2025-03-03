"use client"
import * as React from 'react'
import { Button } from '@/components/ui/button';
import Header from '@/components/header';
import Footer from "@/components/footer";
import { getSubjects } from '@/utils/queries/get-subject';
import { CreateNoteForm } from "@/components/forms/create-note-form";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { notFound } from 'next/navigation';
import { DialogTitle } from '@radix-ui/react-dialog';
import LoadNotesByClass from '@/components/class-load-notes';

import FavouriteButtonWrapper from "@/components/FavouriteButtonWrapper";

interface PageProps {
  params: Promise<{ id: number }>;
}

interface ClassData {
  id: number;
  name: string;
  description?: string; 
}


export default function ClassNotesPage({ params }: PageProps) {
  const { id } =  React.use(params);
  const [currentClass, setCurrentClass] = React.useState<ClassData | null>(null);


  React.useEffect(() => {
    async function fetchData() {
      try {
        // Validate the id parameter
        if (!id || isNaN(Number(id))) {
          console.error('Invalid class ID:', id);
          notFound();
          return;
        }

        // Fetch the subjects and current class
        const subjects = await getSubjects();
        const classData = subjects.find((subject: { id: number; }) => subject.id === Number(id));

        if (!classData) {
          console.error('Class not found:', id);
          notFound();
          return;
        }

        setCurrentClass(classData);
      } catch (error) {
        console.error('Error fetching class data:', error);
      }
    }
    fetchData();
  }, [id]);

  const [refreshKey, setRefreshKey] = React.useState(0);

  const refreshNotes = () => setRefreshKey((prev) => prev + 1);
  


  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      <main className="p-8 max-w-5xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-semibold">{currentClass ? currentClass.name : 'Loading...'}
          </h2>
          <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline">
                          Create a new Note
                          </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogTitle></DialogTitle>
                        <CreateNoteForm classId={Number(id)} refresh={refreshNotes}/>
                      </DialogContent>
                    </Dialog>
        </div>
        <div>
          <LoadNotesByClass classId={Number(id)} refresh={refreshNotes} key={refreshKey}></LoadNotesByClass>
        </div>

        
      </main>
      <Footer />
    </div>
  );
  }