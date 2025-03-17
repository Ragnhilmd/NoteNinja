"use client";

import { useState, useEffect } from "react";
import { Icons } from "@/components/ui/icons";
import { toggleFavourite, fetchFavouriteStatus } from "@/utils/queries/toggle-favourite";

interface FavouriteButtonProps {
  noteId: number;
  onToggle?: () => void; // 🔥 Add onToggle prop to notify parent components
}

const FavouriteButton: React.FC<FavouriteButtonProps> = ({ noteId, onToggle }) => {
  const StarComponent = Icons["Star"];
  const [isFavourite, setIsFavourite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStatus() {
      try {
        const status = await fetchFavouriteStatus(noteId);
        setIsFavourite(status);
      } catch (error) {
        console.error("Error fetching favourite status:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStatus();
  }, [noteId]);

  async function handleToggleFavourite() {
    try {
      const newStatus = await toggleFavourite(noteId);
      setIsFavourite(newStatus);
      if (onToggle) onToggle(); // 🔥 Trigger UI refresh in parent component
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
