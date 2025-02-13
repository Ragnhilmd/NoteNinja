'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { createClient } from '@/utils/supabase/client'

export function UserSearch({ onSelect }: { onSelect: (userId: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState<Array<{ id: string, uname: string, fname: string, lname: string }>>([])
  const supabase = createClient()

  const searchUsers = async (query: string) => {
    if (query.length < 2) {
      setResults([])
      return
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('id, uname, fname, lname')
      .or(`fname.ilike.%${query}%,lname.ilike.%${query}%,uname.ilike.%${query}%`)
      .limit(5)

    if (data && !error) {
      setResults(data)
    }
  }

  return (
    <div className="relative">
      <Input
        type="text"
        placeholder="Search users..."
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value)
          searchUsers(e.target.value)
        }}
      />
      {results.length > 0 && (
        <div className="absolute w-full bg-white border rounded-md mt-1 shadow-lg z-10">
          {results.map((user) => (
            <div
              key={user.id}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                onSelect(user.id)
                setSearchQuery('')
                setResults([])
              }}
            >
              {user.fname} {user.lname} ({user.uname})
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
