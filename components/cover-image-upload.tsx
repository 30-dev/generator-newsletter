"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, X, Eye, AlertCircle, CheckCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface CoverImageUploadProps {
  value?: string
  onChange: (url: string) => void
}

export function CoverImageUpload({ value, onChange }: CoverImageUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona un archivo de imagen válido (PNG, JPG, GIF, WebP)")
      return
    }

    // Verificar tamaño del archivo (máximo 2MB para portada)
    if (file.size > 2 * 1024 * 1024) {
      alert("La imagen es demasiado grande. Por favor selecciona una imagen menor a 2MB")
      return
    }

    // Verificar dimensiones recomendadas
    const img = new Image()
    img.onload = () => {
      const aspectRatio = img.width / img.height
      if (aspectRatio < 1.5 || aspectRatio > 3) {
        const proceed = confirm(
          `⚠️ ADVERTENCIA: La imagen tiene una proporción de ${aspectRatio.toFixed(2)}:1\n\n` +
            "Para mejores resultados, usa imágenes con proporción entre 1.5:1 y 3:1 (más anchas que altas)\n" +
            "Ejemplo: 1200x600px o 1500x500px\n\n" +
            "¿Deseas continuar de todos modos?",
        )
        if (!proceed) return
      }

      setUploading(true)

      try {
        const reader = new FileReader()
        reader.onload = (e) => {
          const base64 = e.target?.result as string
          onChange(base64)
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
    img.src = URL.createObjectURL(file)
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
    onChange("")
  }

  return (
    <div className="space-y-4">
      {/* Instrucciones importantes */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Instrucciones para la imagen de portada:</strong>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              • <strong>Tamaño recomendado:</strong> 1200x600px o 1500x500px
            </li>
            <li>
              • <strong>Proporción ideal:</strong> 2:1 o 3:1 (más ancha que alta)
            </li>
            <li>
              • <strong>Formato:</strong> PNG o JPG de alta calidad
            </li>
            <li>
              • <strong>Peso máximo:</strong> 2MB
            </li>
            <li>
              • <strong>Contenido:</strong> Evita texto pequeño, se verá borroso
            </li>
          </ul>
        </AlertDescription>
      </Alert>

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
            <p className="mt-2 text-sm text-gray-600">Procesando imagen de portada...</p>
          </div>
        ) : (
          <>
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-600">
              Arrastra la imagen de portada aquí o{" "}
              <label className="text-primary cursor-pointer hover:underline font-medium">
                selecciona un archivo
                <input type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
              </label>
            </p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG recomendados • Máximo 2MB</p>
          </>
        )}
      </div>

      {/* Campo de URL alternativo */}
      <div>
        <Label>O usar URL de imagen externa</Label>
        <div className="flex gap-2">
          <Input
            value={value?.startsWith("data:") ? "" : value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://ejemplo.com/portada.jpg"
          />
          {value && (
            <Button variant="outline" size="sm" onClick={removeImage}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-1">Asegúrate de que la URL sea pública y permanente</p>
      </div>

      {/* Vista previa de la imagen */}
      {value && (
        <div>
          <Label className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Vista previa de portada
          </Label>
          <div className="mt-2 border rounded-lg overflow-hidden bg-gray-50">
            <img
              src={value || "/placeholder.svg"}
              alt="Vista previa de portada"
              className="w-full h-48 object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.svg?height=200&width=400&text=Error+al+cargar+imagen"
              }}
            />
          </div>
          <div className="mt-2 flex justify-between items-center">
            <div className="flex items-center gap-2 text-xs text-green-600">
              <CheckCircle className="h-3 w-3" />
              <span>Imagen de portada cargada</span>
            </div>
            <Button variant="ghost" size="sm" onClick={removeImage} className="text-red-500 hover:text-red-700">
              <X className="h-4 w-4 mr-1" />
              Quitar imagen
            </Button>
          </div>
        </div>
      )}

      {/* Consejos adicionales */}
      <Alert>
        <CheckCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>💡 Consejos para mejores resultados:</strong>
          <ul className="mt-2 space-y-1 text-sm">
            <li>• Usa imágenes con colores que contrasten con tu texto</li>
            <li>• Evita imágenes muy oscuras si tu texto es negro</li>
            <li>• Comprime la imagen antes de subirla para mejor rendimiento</li>
            <li>• Prueba cómo se ve en diferentes dispositivos</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  )
}
