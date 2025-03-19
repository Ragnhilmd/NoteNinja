'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from "next/link";
import { cn } from '@/lib/utils';
import { redirect } from 'next/navigation';

export default function ProfileUpdateForm() {
  const supabase = createClient();
  
  const handleLogout = async () => {
    const supabase =createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }
  const [formState, setFormState] = useState({
    userName: '',
    firstName: '',
    lastName: '',
    admin: false,
  });
  const [loading, setLoading] = useState(true);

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

      const userId = authData.user.id;

      // Fetch profile using the user ID
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("uname, fname, lname, admin")
        .eq("id", userId)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError);
        setLoading(false);
        return;
      }

      // Populate state with fetched data
      setFormState({
        userName: profile?.uname || "",
        firstName: profile?.fname || "",
        lastName: profile?.lname || "",
        admin: profile?.admin || false,
      });

      setLoading(false);
    }

    fetchUserData();
  }, [supabase]);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  // Handle checkbox toggle
  // const handleCheckboxChange = () => {
  //   setFormState({ ...formState, admin: !formState.admin });
  // };

  // Submit function (direct Supabase update)
  const updateProfile = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission

    const { error } = await supabase
      .from("profiles")
      .update({
        uname: formState.userName,
        fname: formState.firstName,
        lname: formState.lastName,
        admin: formState.admin,
      })
      .eq("id", (await supabase.auth.getUser()).data.user?.id);

    if (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile: " + error.message);
    } else {
      alert("Profile updated successfully!");
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Update info</CardTitle>
          <CardDescription>Change your account details</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={updateProfile} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="userName">User Name</Label>
              <Input id="userName" name="userName" type="text" value={formState.userName} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" name="firstName" type="text" value={formState.firstName} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" name="lastName" type="text" value={formState.lastName} onChange={handleChange} required />
            </div>
            {/* <div className="flex items-center gap-2">
              <input id="admin" type="checkbox" checked={formState.admin} onChange={handleCheckboxChange} />
              <Label htmlFor="admin">Admin</Label>
            </div> */}
            <Button type="submit" variant="outline" className="w-full">Save</Button>
            <Link href="/">
                <Button variant="outline" className="w-full">
                  Back
                </Button>
              </Link>
              <div className="grid gap-2">
                <Button 
                onClick={handleLogout}
                variant="outline" 
                className="w-full"
                >
                  Logout
                </Button>
            </div>
          </form>

        </CardContent>
      </Card>
    </div>
  );
}  