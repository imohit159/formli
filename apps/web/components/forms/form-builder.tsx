"use client"

import * as React from "react"
import { BuilderSidebarLeft } from "./builder-sidebar-left"
import { BuilderCanvas } from "./builder-canvas"
import { BuilderSidebarRight } from "./builder-sidebar-right"

export type FormField = {
  id: string
  type: string
  label: string
  placeholder?: string
  required: boolean
}

export function FormBuilder() {
  const [fields, setFields] = React.useState<FormField[]>([])
  const [selectedFieldId, setSelectedFieldId] = React.useState<string | null>(null)

  const addField = (type: string) => {
    const newField: FormField = {
      id: crypto.randomUUID(),
      type,
      label: `New ${type.replace("_", " ")} field`,
      required: false,
    }
    setFields((prev) => [...prev, newField])
    setSelectedFieldId(newField.id)
  }

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    )
  }

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id))
    if (selectedFieldId === id) {
      setSelectedFieldId(null)
    }
  }

  const selectedField = fields.find((f) => f.id === selectedFieldId)

  return (
    <div className="flex flex-1 overflow-hidden border-t">
      {/* Left Sidebar: Add Fields */}
      <BuilderSidebarLeft onAddField={addField} />

      {/* Middle: Form Editor Canvas */}
      <BuilderCanvas 
        fields={fields} 
        selectedFieldId={selectedFieldId}
        onSelectField={setSelectedFieldId}
        onRemoveField={removeField}
      />

      {/* Right Sidebar: Field Settings */}
      <BuilderSidebarRight 
        selectedField={selectedField}
        onUpdateField={updateField}
      />
    </div>
  )
}
