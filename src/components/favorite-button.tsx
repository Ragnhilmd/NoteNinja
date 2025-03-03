// knapp som er stjerne, blir gul når du trykker på den


"use client";

import { useState, useEffect } from "react";
import { Icons } from "@/components/ui/icons";
import { toggleFavourite, fetchFavouriteStatus } from "@/utils/queries/toggle-favourite";

interface FavouriteButtonProps {
  noteId: number;
  userId: string;
}

const FavouriteButton: React.FC<FavouriteButtonProps> = ({ noteId, userId }) => {
  const StarComponent = Icons["Star"];
  const [isFavourite, setIsFavourite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return; // Hvis userId ikke finnes, ikke hent favorittstatus

    async function fetchStatus() {
      try {
        const status = await fetchFavouriteStatus(noteId, userId);
        setIsFavourite(status);
      } catch (error) {
        console.error("Error fetching favourite status:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStatus();
  }, [noteId, userId]);

  async function handleToggleFavourite() {
    if (!userId) return;

    try {
      const newStatus = await toggleFavourite(noteId, userId);
      setIsFavourite(newStatus);
    } catch (error) {
      console.error("Error toggling favourite:", error);
    }
  }

  return (
    <button
      onClick={handleToggleFavourite}
      disabled={loading}
      className={`p-2 text-xl ${isFavourite ? "text-yellow-500" : "text-gray-400"}`}
    >
      <StarComponent />
    </button>
  );
};

export default FavouriteButton;