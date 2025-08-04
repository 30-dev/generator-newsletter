"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, X, Eye } from "lucide-react"

interface ImageUploadProps {
  value?: {
    url: string
    height: "small" | "medium" | "large" | "auto"
    enabled: boolean
  }
  onChange: (image: { url: string; height: "small" | "medium" | "large" | "auto"; enabled: boolean }) => void
  articleId: string
}

export function ImageUpload({ value, onChange, articleId }: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona un archivo de imagen válido")
      return
    }

    // Verificar tamaño del archivo (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("La imagen es demasiado grande. Por favor selecciona una imagen menor a 5MB")
      return
    }

    setUploading(true)

    try {
      const reader = new FileReader()
      reader.onload = (e) => {
        const base64 = e.target?.result as string
        onChange({
          ...value,
          url: base64,
          enabled: true,
        })
        setUploading(false)
      }
      reader.onerror = () => {
        alert("Error al cargar la imagen")
        setUploading(false)
      }
      reader.readAsDataURL(file)
    } catch (error) {
      alert("Error al procesar la imagen")
      setUploading(false)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const removeImage = () => {
    onChange({
      ...value,
      url: "",
      enabled: false,
    })
  }

  return (
    <div className="space-y-4">
      {/* Checkbox para habilitar/deshabilitar imagen */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id={`image-enabled-${articleId}`}
          checked={value?.enabled ?? true}
          onChange={(e) =>
            onChange({
              url: value?.url || "",
              height: value?.height || "medium",
              enabled: e.target.checked,
            })
          }
          className="rounded border-gray-300"
        />
        <Label htmlFor={`image-enabled-${articleId}`}>Incluir imagen en este artículo</Label>
      </div>

      {value?.enabled && (
        <>
          {/* Área de upload */}
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              dragActive ? "border-primary bg-primary/5" : "border-gray-300"
            } ${uploading ? "opacity-50" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {uploading ? (
              <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="mt-2 text-sm text-gray-600">Procesando imagen...</p>
              </div>
            ) : (
              <>
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">
                  Arrastra una imagen aquí o{" "}
                  <label className="text-primary cursor-pointer hover:underline">
                    selecciona un archivo
                    <input type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
                  </label>
                </p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF hasta 5MB</p>
              </>
            )}
          </div>

          {/* Campo de URL alternativo */}
          <div>
            <Label>O usar URL de imagen</Label>
            <div className="flex gap-2">
              <Input
                value={value?.url?.startsWith("data:") ? "" : value?.url || ""}
                onChange={(e) =>
                  onChange({
                    ...value,
                    url: e.target.value,
                  })
                }
                placeholder="https://ejemplo.com/imagen.jpg"
              />
              {value?.url && (
                <Button variant="outline" size="sm" onClick={removeImage}>
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Radio buttons para el tamaño */}
          <div>
            <Label>Alto de la imagen</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {[
                { value: "small", label: "Pequeño", description: "150px - Para íconos" },
                { value: "medium", label: "Mediano", description: "250px - Estándar" },
                { value: "large", label: "Grande", description: "350px - Destacado" },
                { value: "auto", label: "Automático", description: "Proporción original" },
              ].map((option) => (
                <div key={option.value} className="flex items-start space-x-2">
                  <input
                    type="radio"
                    id={`height-${articleId}-${option.value}`}
                    name={`height-${articleId}`}
                    value={option.value}
                    checked={value?.height === option.value}
                    onChange={(e) =>
                      onChange({
                        ...value,
                        height: e.target.value as "small" | "medium" | "large" | "auto",
                      })
                    }
                    className="mt-1"
                  />
                  <div>
                    <Label htmlFor={`height-${articleId}-${option.value}`} className="font-medium text-sm">
                      {option.label}
                    </Label>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vista previa de la imagen */}
          {value?.url && (
            <div>
              <Label className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Vista previa
              </Label>
              <div className="mt-2 border rounded-lg overflow-hidden bg-gray-50">
                <img
                  src={value.url || "/placeholder.svg"}
                  alt="Vista previa"
                  className={`w-full object-cover ${
                    value.height === "small"
                      ? "h-32"
                      : value.height === "medium"
                        ? "h-48"
                        : value.height === "large"
                          ? "h-64"
                          : "h-auto max-h-96"
                  }`}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/placeholder.svg?height=200&width=400&text=Error+al+cargar+imagen"
                  }}
                />
              </div>
              <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
                <span>Tamaño: {value.height === "auto" ? "Automático" : value.height}</span>
                <Button variant="ghost" size="sm" onClick={removeImage} className="text-red-500 hover:text-red-700">
                  <X className="h-4 w-4 mr-1" />
                  Quitar imagen
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
