"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Save, Upload, Trash2, RotateCcw, Download, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { NewsletterData } from "@/app/page"

interface Template {
  id: string
  name: string
  data: NewsletterData
  createdAt: string
}

interface TemplateManagerProps {
  currentData: NewsletterData
  onLoadTemplate: (data: NewsletterData) => void
  onReset: () => void
}

export function TemplateManager({ currentData, onLoadTemplate, onReset }: TemplateManagerProps) {
  const [templates, setTemplates] = useState<Template[]>([])
  const [templateName, setTemplateName] = useState("")
  const [showSaveForm, setShowSaveForm] = useState(false)

  // Cargar plantillas del localStorage al montar el componente
  useEffect(() => {
    const savedTemplates = localStorage.getItem("newsletter-templates")
    if (savedTemplates) {
      try {
        setTemplates(JSON.parse(savedTemplates))
      } catch (error) {
        console.error("Error al cargar plantillas:", error)
      }
    }
  }, [])

  // Guardar plantillas en localStorage cuando cambie el estado
  useEffect(() => {
    localStorage.setItem("newsletter-templates", JSON.stringify(templates))
  }, [templates])

  const saveTemplate = () => {
    if (!templateName.trim()) {
      alert("Por favor ingresa un nombre para la plantilla")
      return
    }

    const newTemplate: Template = {
      id: Date.now().toString(),
      name: templateName.trim(),
      data: { ...currentData },
      createdAt: new Date().toLocaleDateString("es-ES", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    }

    setTemplates((prev) => [...prev, newTemplate])
    setTemplateName("")
    setShowSaveForm(false)
  }

  const loadTemplate = (template: Template) => {
    const confirmLoad = confirm(
      `¿Estás seguro de que quieres cargar la plantilla "${template.name}"?\n\nEsto reemplazará toda la configuración actual.`,
    )
    if (confirmLoad) {
      onLoadTemplate(template.data)
    }
  }

  const deleteTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId)
    const confirmDelete = confirm(`¿Estás seguro de que quieres eliminar la plantilla "${template?.name}"?`)
    if (confirmDelete) {
      setTemplates((prev) => prev.filter((t) => t.id !== templateId))
    }
  }

  const exportTemplate = (template: Template) => {
    const dataStr = JSON.stringify(template, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `plantilla-${template.name.toLowerCase().replace(/\s+/g, "-")}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importTemplate = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const template = JSON.parse(e.target?.result as string)
            if (template.id && template.name && template.data) {
              // Generar nuevo ID para evitar conflictos
              template.id = Date.now().toString()
              template.createdAt = new Date().toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })
              setTemplates((prev) => [...prev, template])
              alert(`Plantilla "${template.name}" importada exitosamente`)
            } else {
              alert("El archivo no tiene el formato correcto de plantilla")
            }
          } catch (error) {
            alert("Error al leer el archivo. Asegúrate de que sea un archivo JSON válido.")
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  const resetToDefault = () => {
    const confirmReset = confirm(
      "¿Estás seguro de que quieres resetear toda la configuración?\n\nEsto eliminará todos los cambios actuales y volverá a la configuración por defecto.",
    )
    if (confirmReset) {
      onReset()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Save className="w-5 h-5" />
          Gestión de Plantillas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Información */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>💡 Gestiona tus configuraciones:</strong>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                • <strong>Guardar:</strong> Crea una plantilla con la configuración actual
              </li>
              <li>
                • <strong>Cargar:</strong> Aplica una plantilla guardada
              </li>
              <li>
                • <strong>Exportar:</strong> Descarga plantillas como archivos JSON
              </li>
              <li>
                • <strong>Resetear:</strong> Vuelve a la configuración original
              </li>
            </ul>
          </AlertDescription>
        </Alert>

        {/* Botones principales */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setShowSaveForm(!showSaveForm)}
            size="sm"
            className="flex items-center gap-2"
            variant={showSaveForm ? "secondary" : "default"}
          >
            <Save className="w-4 h-4" />
            Guardar Plantilla
          </Button>
          <Button
            onClick={importTemplate}
            size="sm"
            variant="outline"
            className="flex items-center gap-2 bg-transparent"
          >
            <Upload className="w-4 h-4" />
            Importar
          </Button>
          <Button onClick={resetToDefault} size="sm" variant="destructive" className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Resetear Todo
          </Button>
        </div>

        {/* Formulario para guardar plantilla */}
        {showSaveForm && (
          <div className="p-3 border rounded-lg bg-blue-50">
            <Label htmlFor="template-name">Nombre de la plantilla</Label>
            <div className="flex gap-2 mt-1">
              <Input
                id="template-name"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Ej: Newsletter Corporativo, Diseño Verano 2025..."
                onKeyPress={(e) => e.key === "Enter" && saveTemplate()}
              />
              <Button onClick={saveTemplate} size="sm">
                Guardar
              </Button>
              <Button onClick={() => setShowSaveForm(false)} size="sm" variant="outline">
                Cancelar
              </Button>
            </div>
          </div>
        )}

        <Separator />

        {/* Lista de plantillas guardadas */}
        <div>
          <Label className="text-sm font-medium">Plantillas Guardadas ({templates.length})</Label>
          {templates.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Save className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No hay plantillas guardadas</p>
              <p className="text-xs">Guarda tu primera plantilla para reutilizar configuraciones</p>
            </div>
          ) : (
            <div className="space-y-2 mt-2 max-h-64 overflow-y-auto">
              {templates.map((template) => (
                <div key={template.id} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{template.name}</h4>
                    <p className="text-xs text-gray-500">Creada: {template.createdAt}</p>
                    <p className="text-xs text-gray-400">
                      {template.data.articles.length} artículo(s) • {template.data.colors.primary}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      onClick={() => loadTemplate(template)}
                      size="sm"
                      variant="outline"
                      className="text-xs px-2 py-1 h-7"
                    >
                      Cargar
                    </Button>
                    <Button
                      onClick={() => exportTemplate(template)}
                      size="sm"
                      variant="outline"
                      className="text-xs px-2 py-1 h-7"
                    >
                      <Download className="w-3 h-3" />
                    </Button>
                    <Button
                      onClick={() => deleteTemplate(template.id)}
                      size="sm"
                      variant="ghost"
                      className="text-red-500 hover:text-red-700 text-xs px-2 py-1 h-7"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Estadísticas */}
        {templates.length > 0 && (
          <div className="text-xs text-gray-500 text-center pt-2 border-t">
            💾 {templates.length} plantilla(s) guardada(s) en tu navegador
          </div>
        )}
      </CardContent>
    </Card>
  )
}
