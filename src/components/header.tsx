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
        <header className="bg-header w-full p-4 grid grid-cols-3 items-center text-3xl font-bold text-foreground">
            {/* Logo-seksjon (Venstre side) */}
            <div className="flex items-center">
                <Button
                    onClick={() => router.push('/')}
                    variant="ghost"
                    className="flex items-center gap-2 p-0 hover:bg-transparent"
                >
                    <Image src="/logo.png" alt="NoteNinja Logo" width={150} height={150} />
                    <span className="text-3xl">NoteNinja</span>
                </Button>
            </div>

            {/* Søkefelt (Midten) */}
            <div className="flex justify-center flex-1 px-4">
                <input
                    type="text"
                    className="bg-muted text-foreground px-5 py-4 rounded-lg border-2 border-border w-full max-w-2xl text-xl"
                    placeholder="Search for courses or specific notes..." 
                />
            </div>

            {/* Ikoner (Høyre side) */}
            <div className="flex items-center gap-3 justify-end">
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
