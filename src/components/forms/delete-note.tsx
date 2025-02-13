import React from 'react';
import { Button } from "@/components/ui/button";

interface DeleteNoteProps {
    noteId: string;
    onDelete: (id: string) => void;
}

const DeleteNote: React.FC<DeleteNoteProps> = ({ noteId, onDelete }) => {
    const handleDelete = () => {
        onDelete(noteId);
    };

    return (
        <button onClick={handleDelete}>
            Slett notat
        </button>
    );
};

export default DeleteNote;