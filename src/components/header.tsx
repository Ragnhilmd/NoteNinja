'use client'
import { useState } from 'react'
import { Moon, Sun, User } from 'lucide-react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'

export default function Header() {
    const [isDarkMode, setIsDarkMode] = useState(true)
    const router = useRouter()

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode)
        document.documentElement.classList.toggle('dark')
    }
    
    return (
        <header className="bg-background w-full p-6 flex justify-between items-center text-4xl font-bold text-foreground">
            <div className="ml-10">NoteNinja</div>
            <input
                type="text"
                className="bg-muted text-foreground px-4 py-2 rounded-lg border-2 border-border w-1/4 text-lg"
                placeholder="Søk etter fag eller spesifikke notater..."
            />
            <div className="flex items-center gap-4 mr-10">
                <Button
                    onClick={toggleDarkMode}
                    className="p-2 hover:bg-muted/90 bg-muted text-foreground rounded-full transition-colors"
                    aria-label="Toggle dark mode"
                >
                    {isDarkMode ? <Moon size={24} /> : <Sun size={24} />}
                </Button>
                <Button
                    onClick={() => router.push('/user')}
                    className="p-2 hover:bg-muted/90 bg-muted text-foreground rounded-full transition-colors"
                    aria-label="User profile"
                >
                    <User size={24} />
                </Button>
            </div>
        </header>
    )
}

