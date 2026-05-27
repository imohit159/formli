"use client"

import { Plus, Type, Mail, Hash, Calendar, CheckSquare, List } from "lucide-react"
import { Button } from "~/components/ui/button"
import { ScrollArea } from "~/components/ui/scroll-area"

interface BuilderSidebarLeftProps {
  onAddField: (type: string) => void
}

const FIELD_TYPES = [
  { type: "short_text", label: "Short Text", icon: Type },
  { type: "long_text", label: "Long Text", icon: Type },
  { type: "email", label: "Email", icon: Mail },
  { type: "number", label: "Number", icon: Hash },
  { type: "date", label: "Date", icon: Calendar },
  { type: "single_select", label: "Single Select", icon: List },
  { type: "checkbox", label: "Checkbox", icon: CheckSquare },
]

export function BuilderSidebarLeft({ onAddField }: BuilderSidebarLeftProps) {
  return (
    <aside className="w-80 border-r bg-card flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold">Add Fields</h2>
        <p className="text-sm text-muted-foreground">Click a field to add it to your form.</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 grid grid-cols-1 gap-2">
          {FIELD_TYPES.map((field) => (
            <Button
              key={field.type}
              variant="outline"
              className="justify-start gap-2 h-12"
              onClick={() => onAddField(field.type)}
            >
              <field.icon className="size-4" />
              {field.label}
              <Plus className="size-3 ml-auto opacity-50" />
            </Button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  )
}
