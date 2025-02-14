import React from 'react';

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
            Delete note
        </button>
    );
};

export default DeleteNote;