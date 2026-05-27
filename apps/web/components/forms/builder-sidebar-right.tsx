"use client"

import { Settings2 } from "lucide-react"
import { type FormField } from "./form-builder"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { ScrollArea } from "~/components/ui/scroll-area"
import { Switch } from "~/components/ui/switch"

interface BuilderSidebarRightProps {
  selectedField?: FormField
  onUpdateField: (id: string, updates: Partial<FormField>) => void
}

export function BuilderSidebarRight({ 
  selectedField, 
  onUpdateField 
}: BuilderSidebarRightProps) {
  if (!selectedField) {
    return (
      <aside className="w-80 border-l bg-card flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
        <Settings2 className="size-8 mb-4 opacity-20" />
        <p className="text-sm">Select a field to edit its settings.</p>
      </aside>
    )
  }

  return (
    <aside className="w-80 border-l bg-card flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold">Field Settings</h2>
        <p className="text-sm text-muted-foreground capitalize">
          Editing {selectedField.type.replace("_", " ")}
        </p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="field-label">Field Label</Label>
            <Input
              id="field-label"
              value={selectedField.label}
              onChange={(e) => onUpdateField(selectedField.id, { label: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="space-y-0.5">
              <Label htmlFor="required">Required</Label>
              <p className="text-xs text-muted-foreground">
                Respondents must answer this question.
              </p>
            </div>
            <Switch
              id="required"
              checked={selectedField.required}
              onCheckedChange={(checked) => 
                onUpdateField(selectedField.id, { required: checked })
              }
            />
          </div>
          
          {/* Add more settings based on field type here */}
        </div>
      </ScrollArea>
    </aside>
  )
}
