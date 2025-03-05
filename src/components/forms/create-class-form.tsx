"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { LucideIconPicker } from "@/components/ui/lucide-icon-picker";
import { createSubject } from "@/utils/queries/create-subject";
import { DialogDescription, DialogHeader, DialogTitle, Dialog, DialogTrigger, DialogContent } from "../ui/dialog";


export function CreateClassForm() {
  const [selectedIcon, setSelectedIcon] = useState<string>("");
  const [open, setOpen] = useState(false);

  const handleIconSelect = (iconName: string) => {
    setSelectedIcon(iconName);
  };

  const handleSubmit = async (formData: FormData) => {
    const result = await createSubject(formData);
    if (result.success) {
      alert('Class created successfully');
      setOpen(false)
    } else {
      alert(result.error);
    }

  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                Create a new class
              </Button>
            </DialogTrigger>
            <DialogContent>
    <DialogHeader>
      <DialogTitle>Create class</DialogTitle>
      <DialogDescription>
        Create a new class to organize your notes.
      </DialogDescription>
    </DialogHeader>
    
    <div className="mt-4">
        <form action={handleSubmit}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Class Name</Label>
              <Input id="name" name="name" type="text" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">Class code</Label>
              <Input id="code" name="code" type="text" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" required />
            </div>
            <div className="grid gap-2">
                <label htmlFor="icon" className="block text-sm font-medium text-gray-700">
                Select an icon
                </label>
                <input type="hidden" name="icon" value={selectedIcon} />
                <LucideIconPicker onSelectIcon={handleIconSelect} />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="active" name="active" defaultChecked />
              <Label htmlFor="active">Active</Label>
            </div>
            <div>
              <Button type="submit" variant="outline" className="w-full">
                Create class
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