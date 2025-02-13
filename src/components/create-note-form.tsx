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
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createNote } from "@/app/(protected)/notes/actions"
import { createClient } from '@/utils/supabase/client';
import Link from "next/link";

type Checked = DropdownMenuCheckboxItemProps["checked"]

type Item = {
  id: number;
  label: string;
  checked: boolean;
};

export function CreateNoteForm() {
  const [header, setHeader] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false); // Control loading state
  const [userId, setUserId] = useState("");

  const [classes, setClasses] = useState<Item[]>([]);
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
  async function fetchData() {
    try {
      setLoading(true);

      // Fetch Classes
      const { data: classData, error: classesError } = await supabase
        .from("Classes")
        .select("id, class_code");
      if (classesError) throw new Error("classesError");

       // Populate classes, groups, and their states
       const classItems = classData?.map((item) => ({
        id: item.id,
        label: item.class_code,
        checked: false,
      })) || [];

      setClasses(classItems);
      setClassesStates(classItems.map((item) => item.checked));





      // Feth Group ID where the user is a member
      const { data: memberData, error: membersError } = await supabase
      .from("Members")
      .select("group_id")
      .eq("profile_id", userId);

      if(!memberData || memberData.length == 0) {
        setGroups([]); 
        setGroupsStates([]);
      }else{      
        const groupIds = memberData?.map((item) => item.group_id) || []; // Extract group IDs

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

      

      const groupItems = groupData?.map((item) => ({
        id: item.id,
        label: item.name,
        checked: false,
      })) || [];

      
      setGroups(groupItems);

      // Initialize states for checkboxes
      setGroupsStates(groupItems.map((item) => item.checked));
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
}, [userId]);

const [classesStates, setClassesStates] = React.useState(
  classes.map((item) => item.checked)
)

// State for view items
const [groupsStates, setGroupsStates] = React.useState(
  groups.map((item) => item.checked)
)


const handleClassesChange = (index: number, newChecked: Checked) => {
  setClassesStates((prev) =>
    prev.map((checked, i) => (i === index ? !!newChecked : checked)) // Coerce to boolean
  )
}

const handleGroupsChange = (index: number, newChecked: Checked) => {
  setGroupsStates((prev) =>
    prev.map((checked, i) => (i === index ? !!newChecked : checked)) // Coerce to boolean
  )
}

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create New Note</CardTitle>
        <CardDescription>Fill in the details to create a new note</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={createNote}>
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
      {/* Appearance Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="w-full">Classes</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Class Options</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {classes.map((item, index) => (
            <DropdownMenuCheckboxItem
              key={item.id}
              checked={classesStates[index]}
              onCheckedChange={(newChecked) =>
                handleClassesChange(index, newChecked)
              }
            >
              {item.label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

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
      name="classes"
      value={JSON.stringify(classes.filter((_, id) => classesStates[id]).map((e) => e.id))}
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
              <Link href="/">
            <Button variant="outline" className="w-full">
              Back
            </Button>
          </Link>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
