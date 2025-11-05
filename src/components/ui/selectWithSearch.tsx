"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useSearchCity } from "@/hooks/useSearchCity"

interface SelectWithSearchProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export default function SelectWithSearch({ 
  value, 
  onValueChange,
  placeholder = "Search location..."
}: SelectWithSearchProps) {
  const [open, setOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const { cities, loading } = useSearchCity(searchQuery)

  const selectedCity = cities.find((city) => city.displayName === value)

  const handleSelect = (cityName: string) => {
    const newValue = cityName === value ? "" : cityName
    onValueChange?.(newValue)
    setOpen(false)
    setSearchQuery("")
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-[hsl(0,0%,80%)] border-1 border-gray-500 rounded-md text-sm hover:bg-[hsl(0,0%,80%)] font-semibold"
        >
          {value || selectedCity?.displayName || placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput 
            placeholder="Search city..." 
            className="h-9"
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            {loading && (
              <div className="flex items-center justify-center p-4">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="ml-2 text-sm text-muted-foreground">Searching...</span>
              </div>
            )}
            {!loading && cities.length === 0 && searchQuery.length >= 2 && (
              <CommandEmpty>No cities found.</CommandEmpty>
            )}
            {!loading && searchQuery.length < 2 && (
              <CommandEmpty className="p-2 text-sm">Type at least 2 characters to search...</CommandEmpty>
            )}
            <CommandGroup>
              {cities.map((city) => (
                <CommandItem
                  key={city.id}
                  value={city.displayName}
                  onSelect={() => handleSelect(city.displayName)}
                >
                  {city.displayName}
                  <Check
                    className={cn(
                      "ml-auto h-4 w-4",
                      value === city.displayName ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
