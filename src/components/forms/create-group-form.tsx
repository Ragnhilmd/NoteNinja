"use client";

import { useState } from "react";
import { UserSearch } from "@/components/search/user-search";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { createGroup } from "@/utils/queries/create-group"; 
import { Dialog, DialogContent, DialogTrigger, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";

type SelectedUser = {
  id: string;
  uname: string;
  fname: string;
  lname: string;
};

export function CreateGroupForm() {
  const [selectedMembers, setSelectedMembers] = useState<SelectedUser[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);


  const addMember = (user: SelectedUser) => {
    if (!selectedMembers.some(member => member.id === user.id)) {
      setSelectedMembers([...selectedMembers, user]);
    }
  };

  const removeMember = (userId: string) => {
    setSelectedMembers(selectedMembers.filter(member => member.id !== userId));
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                Create a new group
              </Button>
            </DialogTrigger>
            <DialogContent>
    <DialogHeader>
      <DialogTitle>Create group</DialogTitle>
      <DialogDescription>
        Create a new group to collaborate with others.
      </DialogDescription>
    </DialogHeader>
    <div className="mt-4">
    <form action={async (formData) => {
      try {
        console.log('Submitting form with members:', selectedMembers)
        formData.append('members', JSON.stringify(selectedMembers.map(member => member.id)));
        await createGroup(formData);
        setOpen(false)
      } catch (e) {
        console.error('Form submission error:', e)
        setError(e instanceof Error ? e.message : 'Failed to create group')
      }
    }}>
      <div className="flex flex-col gap-6">
      <div className="grid gap-2">
        <Label htmlFor="name">Group Name</Label>
        <Input id="name" name="name" type="text" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="members">Add Members</Label>
        <UserSearch onSelect={addMember} />
        {selectedMembers.length > 0 && (
          <div className="mt-2">
            <p className="text-sm text-gray-500">Selected members: {selectedMembers.length}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {selectedMembers.map((member) => (
                <Button
                  key={member.id}
                  variant="secondary"
                  size="sm"
                  onClick={() => removeMember(member.id)}
                  type="button"
                >
                  {member.fname} {member.lname} ({member.uname}) ×
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
      {error && (
        <div className="text-red-500 text-sm mt-2">
          Error: {error}
        </div>
      )}
      <div>
        <Button type="submit" variant="outline" className="w-full">
        Create Group
        </Button>
      </div>
      </div>
    </form>
    </div>
    </DialogContent>
          </Dialog>
    </div> 

  );
}