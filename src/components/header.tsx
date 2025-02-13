'use client'
import { useState } from 'react'
import { Moon, Sun, User } from 'lucide-react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'
import Image from 'next/image';

export default function Header() {
    const [isDarkMode, setIsDarkMode] = useState(true)
    const router = useRouter()

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode)
        document.documentElement.classList.toggle('dark')
    }
    
    return (
        <header className="bg-background w-full p-4 flex justify-between items-center text-3xl font-bold text-foreground">
            {/* Logo-seksjon */}
            <div className="flex items-center gap-2">
                <Image src="/logo.png" alt="NoteNinja Logo" width={200} height={200} />
                <span className="text-2xl">NoteNinja</span>

            </div>

            {/* Søkefelt */}
            <input
                type="text"
                className="bg-muted text-foreground px-4 py-3 rounded-lg border-2 border-border w-1/3 text-lg"
                placeholder="Søk etter fag eller spesifikke notater..."
            />

            {/* Ikoner */}
            <div className="flex items-center gap-3">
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
