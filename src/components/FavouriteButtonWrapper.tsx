"use client";

import { useEffect, useState } from "react";
import FavouriteButton from "@/components/favorite-button";
import { checkAuth } from "@/utils/queries/auth";

interface Props {
  noteId: number;
}

export default function FavouriteButtonWrapper({ noteId }: Props) {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const { profileData } = await checkAuth();
        if (profileData?.id) {
          setUserId(profileData.id);
        }
      } catch (error) {
        console.error("Error fetching user ID:", error);
      }
    }

    fetchUser();
  }, []);

  if (!userId) return null; // Ikke vis knappen hvis brukeren ikke er logget inn

  return <FavouriteButton noteId={noteId} userId={userId} />;
}

