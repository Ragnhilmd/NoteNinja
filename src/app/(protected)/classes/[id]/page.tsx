"use client"

import * as React from 'react'
import Header from '@/components/header';
import Footer from "@/components/footer";
import { getSubjects } from '@/utils/queries/get-subject';
import { CreateNoteForm } from "@/components/forms/create-note-form"
import { notFound } from 'next/navigation';
import LoadNotesByClass from '@/components/class-load-notes';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';
import { toggleSubject } from '@/utils/queries/toggle-subject';


interface PageProps {
  params: Promise<{ id: number }>;
}

interface ClassData {
  id: number;
  name: string;
  description?: string; 
  active: boolean;
}


export default function ClassNotesPage({ params }: PageProps) {
  const supabase = createClient()
  const { id } =  React.use(params);
  const [currentClass, setCurrentClass] = React.useState<ClassData | null>(null);
  const [isAdmin, setIsAdmin] = React.useState(false);

    React.useEffect(() => {
      async function fetchUserData() {
        
        const { data: authData, error: authError } = await supabase.auth.getUser();
    
        if (authError || !authData?.user?.id) {
          console.error("Authentication error:", authError);
          return;
        }
  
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
  
  const handleToggleSubject = async () => {
    if (!currentClass) return;


    const updatedClass = await toggleSubject(currentClass.id, currentClass.active);

    if (updatedClass) {
      setCurrentClass({ ...currentClass, active: !currentClass.active });
    }

    window.location.reload()
  }

  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      <main className="p-8 max-w-5xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-semibold">{currentClass ? currentClass.name : 'Loading...'}
          </h2>
          {currentClass?.active ? (<>  
            {isAdmin ? (<><Button variant="outline" onClick={handleToggleSubject}>Disable subject</Button></>) : (<></>)}          
            <CreateNoteForm classId={Number(id)} refresh={refreshNotes}/>       
          </>) : (<>
          {isAdmin ? (<><Button variant="outline" onClick={handleToggleSubject}>Enable subject</Button></>) : (<></>)}
          <p>This class is not active at the moment.</p></>)}
        </div>
        <div>
          <LoadNotesByClass classId={Number(id)} refresh={refreshNotes} key={refreshKey}></LoadNotesByClass>
        </div>

        
      </main>
      <Footer />
    </div>
  );
  }