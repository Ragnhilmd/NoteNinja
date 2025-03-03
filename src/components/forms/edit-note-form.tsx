"use client";

import { useState, useEffect } from "react";
import * as React from "react"
import { Button } from "@/components/ui/button";
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { editNotes } from "@/utils/queries/edit-notes";
import { createClient } from '@/utils/supabase/client';
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";

type Checked = DropdownMenuCheckboxItemProps["checked"]

type Item = {
  id: number;
  label: string;
  checked: boolean;
};

export function EditNoteForm({ noteId, refresh }: { noteId: number, refresh: () => void}) {
  const [header, setHeader] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false); // Control loading state
  const [userId, setUserId] = useState("");
  const [groups, setGroups] = useState<Item[]>([]);




  const supabase = createClient();


  // Fetch user data on mount
  useEffect(() => {
    async function fetchUserData() {
      setLoading(true);
      
      const { data: authData, error: authError } = await supabase.auth.getUser();
  
      if (authError || !authData?.user?.id) {
        console.error("Authentication error:", authError);
        setLoading(false);
        return;
      }

      setUserId(authData.user.id);
      setLoading(false)
      
      
    }
    fetchUserData()
}, [supabase])

useEffect(() => {
    async function fetchNote() {
      if (!noteId) return;
      setLoading(true);

      const { data, error } = await supabase
        .from("Notes")
        .select("name, content")
        .eq("id", noteId)
        .single();

      if (error) {
        console.error("Error fetching note:", error);
      } else {
        setHeader(data.name);
        setContent(data.content);
      }

      setLoading(false);
    }

    fetchNote();
  }, [noteId, supabase]);

  // Fetch user's groups and pre-check selected groups
  useEffect(() => {
    async function fetchGroups() {
      if (!userId) return;

      setLoading(true);
      
      // Get groups where user is a member
      const { data: memberData, error: membersError } = await supabase
        .from("Members")
        .select("group_id")
        .eq("profile_id", userId);

      if (membersError || !memberData) {
        console.error("Error fetching member groups:", membersError);
        setGroups([]);
        setGroupsStates([]);
        setLoading(false);
        return;
      }

      const groupIds = memberData.map((item: { group_id: number }) => item.group_id);

      if (groupIds.length === 0) {
        setGroups([]);
        setGroupsStates([]);
        setLoading(false);
        return;
      }

      // Fetch group details
      const { data: groupData, error: groupsError } = await supabase
        .from("Groups")
        .select("id, name")
        .in("id", groupIds);

      if (groupsError || !groupData) {
        console.error("Error fetching groups:", groupsError);
        setLoading(false);
        return;
      }

      // Fetch groups that already have access to this note
      const { data: noteGroupsData, error: noteGroupsError } = await supabase
        .from("GroupNotes")
        .select("group_id")
        .eq("note_id", noteId);

      if (noteGroupsError) {
        console.error("Error fetching note groups:", noteGroupsError);
      }

      const selectedGroupIds = noteGroupsData?.map((item: { group_id: number }) => item.group_id) || [];


      // Format groups and pre-check selected ones
      const groupItems = groupData.map((item: {id: number, name: string}) => ({
        id: item.id,
        label: item.name,
        checked: selectedGroupIds.includes(item.id),
      }));

      setGroups(groupItems);
      setGroupsStates(groupItems.map((item: {checked: boolean}) => item.checked));

      setLoading(false);
    }

    fetchGroups();
  }, [supabase, userId, noteId]);


// State for view items
const [groupsStates, setGroupsStates] = React.useState<boolean[]>([]);

// Update groupsStates when groups are set
useEffect(() => {
  setGroupsStates(groups.map((item) => item.checked));
}, [groups]);


const handleGroupsChange = (index: number, newChecked: Checked) => {
  setGroupsStates((prev) =>
    prev.map((checked, i) => (i === index ? !!newChecked : checked)) // Coerce to boolean
  )
}

async function handleSubmit(event:React.FormEvent) {
  event.preventDefault();
  setLoading(true);

  try{
    const formData = new FormData();
    formData.append("note_id", noteId.toString());
    formData.append("header", header);
    formData.append("content", content);
    formData.append("userId", userId);
    formData.append("groups", JSON.stringify(groups.filter((_, id) => groupsStates[id]).map((e) => e.id)));

    await editNotes(formData)
    refresh()
  } catch (error) {
    console.error('Error editing note', error)
  } finally {
    setLoading(false);
  }
}

  return (
    <div>
    <DialogHeader>
    <DialogTitle>Edit Note</DialogTitle>
      <DialogDescription>
    Fill in the details to edit your note
      </DialogDescription>
    </DialogHeader>
    <div className="mt-4">
        <form onSubmit={handleSubmit} >
          <div className="w-full flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Note Header</Label>
              <Input
                id="header"
                name="header"
                type="text"
                required
                value={header}
                onChange={(e) => setHeader(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                name="content"
                required
                className="h-48"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="flex gap-4">

      {/* View Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="w-full">Groups</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Group Options</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {groups.map((item, index) => (
            <DropdownMenuCheckboxItem
              key={item.id}
              checked={groupsStates[index]}
              onCheckedChange={(newChecked) =>
                handleGroupsChange(index, newChecked)
              }
            >
              {item.label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
            <input
      type="hidden"
      name="userId"
      value={userId}
    />
     <input
      type="hidden"
      name="noteId"
      value={noteId}
    />
    <input
      type="hidden"
      name="groups"
      value={JSON.stringify(groups.filter((_, id) => groupsStates[id]).map((e) => e.id))}
    />
            <div>
              <Button
                type="submit"
                variant="outline"
                className="w-full"
                disabled={loading} // Disable button while loading
              >
                {loading ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
