import { Button } from "@/components/ui/button";
import { checkAuth } from "@/utils/queries/auth";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { getSubjects } from "@/utils/queries/get-subject";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { CreateGroupForm } from "@/components/forms/create-group-form";
import { CreateClassForm } from "@/components/forms/create-class-form";
import { Icons } from "@/components/ui/icons";
import React from "react";

import Link from "next/link";
import { getUserGroups } from '@/utils/queries/get-groups';

export default async function PrivatePage() {
  const { profileData } = await checkAuth();
  const subjects = await getSubjects(3);
  const groups = await getUserGroups(3);

  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      {profileData.admin && (
        <div className="flex gap-2">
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
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <DialogTitle>Create a new group</DialogTitle>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <CreateGroupForm />
            </DialogContent>
          </Dialog>
        </div>
      )}
      <main className="p-8 max-w-5xl w-full">
        <section className="bg-card p-6 rounded-lg border shadow-lg mb-6">
          <h2 className="text-2xl font-semibold">Favorites</h2>
          <p>See your favorite notes here.</p>
        </section>

        <h2 className="text-3xl font-semibold mb-4">Welcome to NoteNinja</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subjects.length > 0 ? (
            subjects.map(
              (subject: {
                class_code: string;
                name: string;
                icon: keyof typeof Icons;
                description: string;
              }) => (
                <div
                  key={subject.class_code}
                  className="bg-card p-6 rounded-lg border shadow-lg text-center"
                >
                  <h3 className="text-2xl font-semibold">{subject.name}</h3>

                  {/* Render ikon basert på tekst-strengen som er lagret i subject.icon */}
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
              )
            )
          ) : (
            <p className="text-center text-gray-500">No courses found.</p>
          )}
        </div>

        <div className="text-center mt-6 mb-12">
          <Link href="/classes">
            <Button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg text-lg font-semibold border shadow-md hover:bg-secondary/90 hover:shadow-lg">
              Show all courses
            </Button>
          </Link>
        </div>

        <h2 className="text-3xl font-semibold mb-4">Featured Groups</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.length > 0 ? (
            groups.map((group) => (
              <div key={group.id} className="bg-card p-6 rounded-lg border shadow-lg text-center">
                <h3 className="text-2xl font-semibold">{group.name}</h3>
                <p className="text-lg my-4">{group.description}</p>
                  <Button className="w-full">View group</Button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No groups found.</p>
          )}
        </div>

        <div className="text-center mt-6">
          <Link href="/groups">
            <Button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg text-lg font-semibold border shadow-md hover:bg-secondary/90 hover:shadow-lg">
              Show all groups
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
