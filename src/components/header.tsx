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
                <input
                    type="text"
                    className="bg-muted text-foreground px-5 py-2 rounded-lg border-2 border-border w-full max-w-2xl text-xl"
                    placeholder="Search for courses or specific notes..." />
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
        </>

    )
}
