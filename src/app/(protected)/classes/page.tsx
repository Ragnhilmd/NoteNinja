import { Button } from '@/components/ui/button';
import { checkAuth } from '@/utils/queries/auth';
import Header from '@/components/header';
import Footer from "@/components/footer";
import { getSubjects } from '@/utils/queries/get-subject';
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { CreateClassForm } from "@/components/forms/create-class-form";
import { Icons } from "@/components/ui/icons";
import Link from 'next/link';
import React from "react";

export default async function ClassesPage() {
  const { profileData } = await checkAuth();
  const subjects = await getSubjects();

  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      {profileData.admin && (
        <div className="flex gap-2 mt-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <DialogTitle>Create a new class</DialogTitle>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <CreateClassForm />
            </DialogContent>
          </Dialog>
        </div>
      )}
      <main className="p-8 max-w-5xl w-full">
        <h2 className="text-3xl font-semibold mb-4">All Classes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subjects.length > 0 ? (
            subjects.map((subject) => (
              <div key={subject.id} className="bg-card p-6 rounded-lg border shadow-lg text-center">
                <h3 className="text-2xl font-semibold">{subject.name}</h3>
                <div className="mx-auto my-4">
                  {Icons[subject.icon as keyof typeof Icons] ? (
                    React.createElement(
                      Icons[subject.icon as keyof typeof Icons],
                      { className: "w-12 h-12 mx-auto text-primary" }
                    )
                  ) : (
                    <span>Ikon ikke funnet</span>
                  )}
                </div>
                <p className="text-lg my-4">{subject.description}</p>
                <Link href={`/classes/${subject.id}`}>
                  <Button className="w-full">See notes</Button>
                </Link>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No classes found.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
