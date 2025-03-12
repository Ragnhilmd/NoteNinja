'use client'

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getNoteBySlug } from '@/utils/queries/get-notes'
import { Note } from '@/utils/supabase/types'
import { ScrollArea } from "@/components/ui/scroll-area"

export default function LoadPublicNote({ slug }: { slug: string }) {
    const [note, setNote] = React.useState<Note | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        async function fetchNote() {
            try {
                setLoading(true);
                setError(null);
                const data = await getNoteBySlug(slug);
                if (!data) {
                    setError('Note not found');
                    return;
                }
                setNote(data);
            } catch(error) {
                console.error("Error fetching note", error);
                setError('Failed to load note');
            } finally {
                setLoading(false);
            }
        }
        fetchNote();
    }, [slug]);

    if (loading) return <p className="text-center text-gray-500">Loading...</p>;
    if (error) return <p className="text-center text-gray-500">{error}</p>;
    if (!note) return null;

    return (
        <Card className="w-[800px] mx-auto">
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <CardTitle className="text-2xl font-bold">{note.name}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">By {note.publisher}</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[60vh] w-full rounded-md border p-4">
                    <div className="prose prose-stone dark:prose-invert">
                        {note.content}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
