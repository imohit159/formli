"use client"

import { Trash2 } from "lucide-react"
import { type FormField } from "./form-builder"
import { Button } from "~/components/ui/button"
import { Card, CardContent } from "~/components/ui/card"
import { ScrollArea } from "~/components/ui/scroll-area"
import { cn } from "~/lib/utils"

interface BuilderCanvasProps {
  fields: FormField[]
  selectedFieldId: string | null
  onSelectField: (id: string) => void
  onRemoveField: (id: string) => void
}

export function BuilderCanvas({ 
  fields, 
  selectedFieldId, 
  onSelectField, 
  onRemoveField 
}: BuilderCanvasProps) {
  return (
    <main className="flex-1 bg-muted/30 flex flex-col overflow-hidden">
      <div className="p-4 border-b bg-background flex items-center justify-between">
        <h2 className="font-semibold">Form Editor</h2>
        <div className="flex items-center gap-2">
           {/* Future: Save, Preview buttons */}
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="max-w-2xl mx-auto py-12 px-4 space-y-4">
          {fields.length === 0 ? (
            <div className="border-2 border-dashed rounded-xl p-12 text-center text-muted-foreground bg-background">
              <p>Your form is empty.</p>
              <p className="text-sm">Add fields from the left sidebar to get started.</p>
            </div>
          ) : (
            fields.map((field) => (
              <Card
                key={field.id}
                className={cn(
                  "cursor-pointer transition-all hover:ring-2 hover:ring-primary/20",
                  selectedFieldId === field.id && "ring-2 ring-primary"
                )}
                onClick={() => onSelectField(field.id)}
              >
                <CardContent className="p-4 flex items-start gap-4">
                  <div className="flex-1 space-y-1">
                    <p className="font-medium">{field.label || "Untitled Field"}</p>
                    <p className="text-sm text-muted-foreground uppercase text-[10px] tracking-wider">
                      {field.type.replace("_", " ")}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 text-muted-foreground hover:text-destructive"
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemoveField(field.id)
                    }}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>
    </main>
  )
}
