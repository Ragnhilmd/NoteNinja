"use client";
import * as React from "react";
import { use } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { CreateNoteForm } from "@/components/forms/create-note-form";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { notFound } from "next/navigation";
import { DialogTitle } from "@radix-ui/react-dialog";
import LoadNotesByGroup from "@/components/groups-load-notes";
import { getGroupById } from "@/utils/queries/get-groups";

interface PageProps {
  params: Promise<{ id: string }>;
}

interface GroupData {
  id: number;
  name: string;
  description?: string;
}

export default function GroupNotesPage({ params }: PageProps) {
  const { id } = use(params); // ✅ Unwrap the params promise
  const [currentGroup, setCurrentGroup] = React.useState<GroupData | null>(null);

  React.useEffect(() => {
    async function fetchData() {
      try {
        if (!id || isNaN(Number(id))) {
          console.error("Invalid group ID:", id);
          notFound();
          return;
        }

        const groupData = await getGroupById(Number(id));
        console.log("Fetched group data:", groupData);

        if (!groupData) {
          console.error("Group not found:", id);
          notFound();
          return;
        }
        setCurrentGroup(groupData);
      } catch (error) {
        console.error("Error fetching group data:", error);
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
          <h2 className="text-3xl font-semibold">
            {currentGroup ? currentGroup.name : "Loading..."}
          </h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Create a new Note</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle></DialogTitle>
              <CreateNoteForm groupId={Number(id)} refresh={refreshNotes} />
            </DialogContent>
          </Dialog>
        </div>
        <div>
          <LoadNotesByGroup
            groupId={Number(id)}
            refresh={refreshNotes}
            key={refreshKey}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
