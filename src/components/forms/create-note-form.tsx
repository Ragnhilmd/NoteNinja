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
import { createClient } from '@/utils/supabase/client';
import { DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogContent, Dialog } from "../ui/dialog";
import { createNote } from "@/utils/queries/create-note";

type Checked = DropdownMenuCheckboxItemProps["checked"]

type Item = {
  id: number;
  label: string;
  checked: boolean;
};

export function CreateNoteForm({ classId, refresh }: { classId: number, refresh: () => void}) {
  const [header, setHeader] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false); // Control loading state
  const [userId, setUserId] = useState("");
  const [groups, setGroups] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);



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
  async function fetchData() {
    try {
      setLoading(true);
      // Feth Group ID where the user is a member
      const { data: memberData, error: membersError } = await supabase
      .from("Members")
      .select("group_id")
      .eq("profile_id", userId);

      if(!memberData || memberData.length == 0) {
        setGroups([]); 
        setGroupsStates([]);
      }else{      
        const groupIds = memberData?.map((item: {group_id: number}) => item.group_id) || []; // Extract group IDs

        // Fetch Groups where the user is a member
      if(groupIds.length == 0){

        setGroups([])

      }else{
        const { data: groupData, error: groupsError } = await supabase
        .from("Groups")
        .select("id, name")
        .in(
          "id",groupIds);
      if (groupsError) throw new Error("groupsError");

      

      const groupItems = groupData?.map((item: {id: number, name: string, }) => ({
        id: item.id,
        label: item.name,
        checked: false,
      })) || [];

      
      setGroups(groupItems);

      // Initialize states for checkboxes
      setGroupsStates(groupItems.map((item: {checked: boolean}) => item.checked));
      }
      }
    if (membersError) throw new Error("membersError");

      

     
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }

  if (userId) {
    fetchData();
  }
}, [supabase, userId]);


// State for view items
const [groupsStates, setGroupsStates] = React.useState(
  groups.map((item) => item.checked)
)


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
    formData.append("header", header);
    formData.append("content", content);
    formData.append("userId", userId);
    formData.append("classId", classId.toString()); 
    //formData.append("groups", JSON.stringify(groups));
    formData.append("groups", JSON.stringify(groups.filter((_, id) => groupsStates[id]).map((e) => e.id)))

    await createNote(formData)
    setOpen((prev) => {
      console.log("Previous state:", prev); // Debugging
      return false;
    });

    setHeader("");
    setContent("");
    setGroupsStates(groups.map(() => false)); 
    
    refresh()
  } catch (error) {
    console.error('Error creating note', error)

  } finally {
    setLoading(false);
  }
}

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline">
                          Create a new Note
                          </Button>
                      </DialogTrigger>
                      <DialogContent>
    <DialogHeader>
    <DialogTitle>Create New Note</DialogTitle>
      <DialogDescription>
    Fill in the details to create a new note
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
      name="classId"
      value={String(classId)}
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
                {loading ? "Publishing..." : "Publish Note"}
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
