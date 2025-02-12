"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
    Card, 
    CardContent, 
    CardDescription, 
    CardHeader, 
    CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";


import { createClass } from "@/app/(protected)/classes/actions";

export function CreateClassForm() {
  const [selectedIcon, setSelectedIcon] = useState<string>("");

  const handleIconSelect = (iconName: string) => {
    setSelectedIcon(iconName);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create New Note</CardTitle>
        <CardDescription>Fill in the details to create a new note</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={createNote}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Note Header</Label>
              <Input id="name" name="name" type="text" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Content</Label>
              <Textarea id="description" name="description" required />
            </div>
            <div>
              <Button type="submit" variant="outline" className="w-full">
                Publish note
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}