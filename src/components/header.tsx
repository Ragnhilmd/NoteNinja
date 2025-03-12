'use client'

import { useState } from 'react'
import { Moon, Sun, User } from 'lucide-react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { ItemSearch } from '@/components/search/item-search'
import { Dialog, DialogContent } from './ui/dialog'
import { NoteView } from './note-view'
import { getNoteById } from '@/utils/queries/get-notes'
import { Note } from '@/utils/supabase/types'

const Header = () => {
    const [isDarkMode, setIsDarkMode] = useState(true)
    const [noteDialog, setNoteDialog] = useState({ isOpen: false, noteId: '' })
    const [selectedNote, setSelectedNote] = useState<Note>()
    const router = useRouter()

    const handleNoteSelect = async (noteId: string) => {
        const note = await getNoteById(noteId)
        if (!note) return
        setSelectedNote(note)
        setNoteDialog({ isOpen: true, noteId })
    }

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode)
        document.documentElement.classList.toggle('dark')
    }

    return (
        <>
        <header className="bg-header w-full p-4 flex justify-between items-center text-2xl font-bold text-foreground">
            {/* Logo-seksjon */}
            <Button
                onClick={() => router.push('/')}
                variant="ghost"
                className="flex items-center gap-2 p-0 hover:bg-transparent">
                <Image
                    src={isDarkMode ? "/logo.invert.png" : "/logo.png"}
                    alt="NoteNinja Logo"
                    width={100}
                    height={100} />
                <span className="text-3xl">NoteNinja</span>
            </Button>

            {/* Søkefelt (Midten) */}
            <div className="flex justify-center flex-1 px-4">
               <ItemSearch onSelect={(item) => 
                {
                    if(item.type === 'note') {
                        handleNoteSelect(item.id)
                    } else if(item.type === 'class') {
                        router.push(`/classes/${item.id}`)
                    } else { 
                        router.push(`/groups/${item.id}`)
                    }
                }
               } />
            </div>

            {/* Ikoner (Høyre side) */}
            <div className="flex items-center gap-3 justify-end">
                <Button
                    onClick={toggleDarkMode}
                    className="p-2 hover:bg-muted/90 bg-muted text-foreground transition-colors"
                    aria-label="Toggle dark mode">
                    {isDarkMode ? <Moon size={40} /> : <Sun size={40} />}
                </Button>
                <Button
                    onClick={() => router.push('/user')}
                    className="p-2 hover:bg-muted/90 bg-muted text-foreground transition-colors"
                    aria-label="User profile">
                    <User size={40} />
                </Button>
            </div>
        </header>
        <div className='border-b border-border mx-2 mb-4 w-[95%]'></div>
        <Dialog open={noteDialog.isOpen} onOpenChange={(open) => setNoteDialog({ isOpen: open, noteId: '' })}>
            <DialogContent key={noteDialog.noteId} className="max-w-3xl">
                {selectedNote && <NoteView 
                    note={selectedNote}
                    refresh={async () => {
                        const note = await getNoteById(noteDialog.noteId)
                        if (note) setSelectedNote(note)
                    }}
                    closeDialog={() => setNoteDialog({ isOpen: false, noteId: '' })}
                />}
            </DialogContent>
        </Dialog>
        </>

    )
}

export default Header;