'use client'

import { useState, useRef, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { createClient } from '@/utils/supabase/client'
import useAuth from '@/utils/queries/client-auth'

type SearchResult = {
  id: string
  title: string
  type: 'note' | 'class' | 'group'
  description?: string
  classCode?: string
  content?: string
}

export function ItemSearch({ onSelect }: { onSelect: (item: SearchResult) => void }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()
  const { user, profile } = useAuth()

  const searchNotesClassesGroups = async (query: string) => {
    if (!profile) {
      console.log('[Search] No profile available')
      return
    }

    console.log('[Search] Starting search with query:', query)
    setError(null)

    // Require at least 2 characters for the search
    if (query.trim().length < 2) {
      console.log('[Search] Query too short, clearing results')
      setResults([])
      return
    }

    try {
      console.log('[Search] Fetching notes & classes in parallel...')

      // Run both queries concurrently
      const [notesRes, classesRes, GroupsRes] = await Promise.all([
        supabase
          .from('Notes')
          .select('id, name, content')
          .or(`name.ilike.%${query}%,content.ilike.%${query}%`)
          .limit(10),
        supabase
          .from('Classes')
          .select('id, name, description, class_code')
          .or(`name.ilike.%${query}%,description.ilike.%${query}%,class_code.ilike.%${query}%`)
          .limit(10),
          supabase
          .from('Groups')
          .select('id, name, description')
          .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
          .in('id', (await supabase
            .from('Members')
            .select('group_id')
            .eq('profile_id', user?.id))
            .data?.map(row => row.group_id) || []
          )
          .limit(10)
      ])

      // Check for errors
      if (notesRes.error) {
        console.error('[Search] Notes error:', notesRes.error)
        throw notesRes.error
      }
      if (classesRes.error) {
        console.error('[Search] Classes error:', classesRes.error)
        throw classesRes.error
      }
      if (GroupsRes.error) {
        console.error('[Search] Groups error:', GroupsRes.error)
        throw GroupsRes.error
      }

      // Extract the data
      const notes = notesRes.data ?? []
      const classes = classesRes.data ?? []
      const groups = GroupsRes.data ?? []

      console.log('[Search] Notes found:', notes.length)
      console.log('[Search] Classes found:', classes.length)
      console.log('[Search] Groups found:', groups.length)

      // Format the results into one array
      const formattedResults: SearchResult[] = [
        ...notes.map((note) => ({
          id: note.id,
          title: note.name,
          content: note.content,
          type: 'note' as const
        })),
        ...classes.map((cls) => ({
          id: cls.id,
          title: cls.name,
          description: cls.description,
          classCode: cls.class_code,
          type: 'class' as const
        })),
        ...groups.map((group) => ({
          id: group.id,
          title: group.name,
          description: group.description,
          type: 'group' as const
        }))
      ]

      console.log('[Search] Final results:', formattedResults)
      setResults(formattedResults)
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Unknown error occurred'
      console.error('[Search] Critical error:', errorMessage)
      setError(errorMessage)
      setResults([])
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  if (!profile) {
    return null
  }

  return (
    <div className="relative w-full" ref={inputRef}>
      <Input
        className="bg-muted text-foreground px-5 py-2 rounded-lg border-2 border-border w-full max-w-2xl text-sm"
        type="text"
        placeholder="Search notes, classes or groups..."
        value={searchQuery}
        onChange={(e) => {
          const value = e.target.value
          console.log('[Input] Search query changed:', value)
          setSearchQuery(value)
          searchNotesClassesGroups(value)
          setShowDropdown(true)
        }}
        onFocus={() => setShowDropdown(true)}
      />
      {error && (
        <div className="absolute top-full w-full z-50 mt-1 p-2 rounded-md border bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      )}
      {showDropdown && results.length > 0 && (
        <div className="absolute top-full w-full z-50 mt-1 rounded-md border bg-popover shadow-md">
         {results.map((item) => (
            <div
                key={`${item.type}-${item.id}`}
                onClick={() => {
                onSelect(item)
                setSearchQuery('')
                setResults([])
                setShowDropdown(false)
                }}
                className="flex items-center gap-2 px-2 py-2 text-sm cursor-pointer hover:bg-accent"
            >
                <span className="text-muted-foreground">
                {item.type === 'note' ? '📝' : item.type === 'class' ? '📚' : '👥'}
                </span>
                <div className="flex flex-col">
                <span className="font-medium">{item.title}</span>
                {item.classCode && (
                    <span className="text-sm text-muted-foreground">{item.classCode}</span>
                )}
                </div>
            </div>
            ))}
        </div>
      )}
    </div>
  )
}