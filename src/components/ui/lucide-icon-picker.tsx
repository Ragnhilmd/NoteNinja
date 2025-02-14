"use client"

import React, { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Icons } from "@/components/ui/icons"


type IconName = keyof typeof Icons

interface LucideIconPickerProps {
  onSelectIcon: (iconName: IconName) => void
}

export function LucideIconPicker({ onSelectIcon }: LucideIconPickerProps) {
  const [search, setSearch] = useState("")
  const [selectedIcon, setSelectedIcon] = useState<IconName | null>(null)

  // Filter icons based on the user’s search input
  const filteredIcons = useMemo(() => {
    return (Object.keys(Icons) as IconName[]).filter((iconName) =>
      iconName.toLowerCase().includes(search.toLowerCase()),
    )
  }, [search])

  const handleSelectIcon = (iconName: IconName) => {
    setSelectedIcon(iconName)
    onSelectIcon(iconName)
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Search Input */}
      <div className="mb-4">
        <Input
          type="text"
          placeholder="Search icons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full"
        />
      </div>

      {/* Selected Icon Display */}
      {selectedIcon && (
        <div className="mb-4 p-4 border rounded-md flex items-center justify-center">
          <div className="mr-2">Selected Icon:</div>
          {
            // Dynamically render the selected icon
            React.createElement(Icons[selectedIcon], { size: 24 })
          }
          <div className="ml-2">{selectedIcon}</div>
        </div>
      )}

      {/* Scrollable Icons Grid */}
      <ScrollArea className="h-[200px] border rounded-md p-4">
        <div className="grid grid-cols-5 gap-4">
          {filteredIcons.map((iconName) => {
            const IconComponent = Icons[iconName]
            return (
              <Button
                key={iconName}
                type="button"
                variant="outline"
                className="h-15 flex flex-col items-center justify-center text-xs"
                onClick={() => handleSelectIcon(iconName)}
                aria-label={`Select ${iconName} icon`}
              >
                <IconComponent size={24} />
              </Button>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}