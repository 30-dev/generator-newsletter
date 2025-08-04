"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2, Palette, ImageIcon, Quote, Link, Globe } from "lucide-react"
import type { NewsletterData } from "@/app/page"
import { ImageUpload } from "@/components/image-upload"
import { CoverImageUpload } from "@/components/cover-image-upload"

interface NewsletterFormProps {
  data: NewsletterData
  onChange: (data: NewsletterData) => void
}

export function NewsletterForm({ data, onChange }: NewsletterFormProps) {
  const updateField = (field: keyof NewsletterData, value: any) => {
    onChange({ ...data, [field]: value })
  }

  const updateColors = (colorKey: string, value: string) => {
    onChange({
      ...data,
      colors: { ...data.colors, [colorKey]: value },
    })
  }

  const addArticle = () => {
    const newArticle = {
      id: Date.now().toString(),
      category: "NUEVA CATEGORÍA",
      title: "Nuevo Artículo",
      content: "Contenido del nuevo artículo...",
      contentFormat: {
        bold: false,
        italic: false,
        fontSize: "medium",
        alignment: "left",
      },
      image: {
        url: "/placeholder.svg?height=300&width=500",
        enabled: true,
        height: "auto",
      },
    }
    onChange({
      ...data,
      articles: [...data.articles, newArticle],
    })
  }

  const updateArticle = (id: string, field: any, value: any) => {
    const updatedArticles = data.articles.map((article) =>
      article.id === id ? { ...article, [field]: value } : article,
    )
    onChange({ ...data, articles: updatedArticles })
  }

  const updateArticleLink = (id: string, linkField: string, value: string) => {
    const updatedArticles = data.articles.map((article) =>
      article.id === id
        ? {
            ...article,
            link: {
              ...article.link,
              [linkField]: value,
            },
          }
        : article,
    )
    onChange({ ...data, articles: updatedArticles })
  }

  const updateArticleQuote = (id: string, quoteField: string, value: string) => {
    const updatedArticles = data.articles.map((article) =>
      article.id === id
        ? {
            ...article,
            quote: {
              ...article.quote,
              [quoteField]: value,
            },
          }
        : article,
    )
    onChange({ ...data, articles: updatedArticles })
  }

  const removeArticle = (id: string) => {
    const filteredArticles = data.articles.filter((article) => article.id !== id)
    onChange({ ...data, articles: filteredArticles })
  }

  const updateFooter = (field: string, value: any) => {
    onChange({
      ...data,
      footer: { ...data.footer, [field]: value },
    })
  }

  const addFooterLink = () => {
    const newLink = { text: "Nuevo Link", url: "https://ejemplo.com" }
    onChange({
      ...data,
      footer: {
        ...data.footer,
        links: [...(data.footer?.links || []), newLink],
      },
    })
  }

  const updateFooterLink = (index: number, field: string, value: string) => {
    const updatedLinks = data.footer?.links?.map((link, i) => (i === index ? { ...link, [field]: value } : link)) || []
    updateFooter("links", updatedLinks)
  }

  const removeFooterLink = (index: number) => {
    const filteredLinks = data.footer?.links?.filter((_, i) => i !== index) || []
    updateFooter("links", filteredLinks)
  }

  const handleImageUpload = async (id: string, file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const base64 = e.target?.result as string
        updateArticle(id, "image", {
          ...data.articles.find((a) => a.id === id)?.image,
          url: base64,
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const updateClosingPhrase = (field: string, value: any) => {
    onChange({
      ...data,
      closingPhrase: { ...data.closingPhrase, [field]: value },
    })
  }

  const updateClosingPhraseStyle = (field: string, value: any) => {
    onChange({
      ...data,
      closingPhrase: {
        ...data.closingPhrase,
        style: { ...data.closingPhrase?.style, [field]: value },
      },
    })
  }

  const updateFooterStyle = (field: string, value: any) => {
    onChange({
      ...data,
      footer: {
        ...data.footer,
        style: { ...data.footer?.style, [field]: value },
      },
    })
  }

  return (
    <div className="space-y-6">
      {/* Header Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Configuración General
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Título del Newsletter</Label>
            <Input
              id="title"
              value={data.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="W-NEWS"
            />
          </div>
          <div>
            <Label htmlFor="date">Fecha</Label>
            <Input
              id="date"
              value={data.date}
              onChange={(e) => updateField("date", e.target.value)}
              placeholder="25 de julio de 2025"
            />
          </div>
          <div>
            <Label>Imagen de Portada</Label>
            <CoverImageUpload value={data.coverImage} onChange={(url) => updateField("coverImage", url)} />
          </div>
          <div>
            <Label htmlFor="headerMode">Modo de Header</Label>
            <select
              id="headerMode"
              value={data.headerMode}
              onChange={(e) => updateField("headerMode", e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="title-date">Título y Fecha + Portada</option>
              <option value="cover-only">Solo Imagen de Portada</option>
            </select>
            <p className="text-sm text-muted-foreground mt-1">
              {data.headerMode === "cover-only"
                ? "La imagen de portada ocupará todo el espacio del header"
                : "Se mostrará el título, fecha y opcionalmente la imagen de portada"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Color Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Personalización de Colores
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="primaryColor">Color Principal</Label>
            <div className="flex gap-2">
              <Input
                id="primaryColor"
                type="color"
                value={data.colors.primary}
                onChange={(e) => updateColors("primary", e.target.value)}
                className="w-16 h-10 p-1"
              />
              <Input
                value={data.colors.primary}
                onChange={(e) => updateColors("primary", e.target.value)}
                placeholder="#4a90e2"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="backgroundColor">Fondo</Label>
            <div className="flex gap-2">
              <Input
                id="backgroundColor"
                type="color"
                value={data.colors.background}
                onChange={(e) => updateColors("background", e.target.value)}
                className="w-16 h-10 p-1"
              />
              <Input
                value={data.colors.background}
                onChange={(e) => updateColors("background", e.target.value)}
                placeholder="#f5f5f5"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="cardBackground">Fondo de Tarjetas</Label>
            <div className="flex gap-2">
              <Input
                id="cardBackground"
                type="color"
                value={data.colors.cardBackground}
                onChange={(e) => updateColors("cardBackground", e.target.value)}
                className="w-16 h-10 p-1"
              />
              <Input
                value={data.colors.cardBackground}
                onChange={(e) => updateColors("cardBackground", e.target.value)}
                placeholder="#ffffff"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="textPrimary">Texto Principal</Label>
            <div className="flex gap-2">
              <Input
                id="textPrimary"
                type="color"
                value={data.colors.textPrimary}
                onChange={(e) => updateColors("textPrimary", e.target.value)}
                className="w-16 h-10 p-1"
              />
              <Input
                value={data.colors.textPrimary}
                onChange={(e) => updateColors("textPrimary", e.target.value)}
                placeholder="#2d2d2d"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Articles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Artículos</h3>
          <Button onClick={addArticle} size="sm" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Agregar Artículo
          </Button>
        </div>

        {data.articles.map((article, index) => (
          <Card key={article.id} className="relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base">Artículo {index + 1}</CardTitle>
              {data.articles.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeArticle(article.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Categoría</Label>
                  <Input
                    value={article.category}
                    onChange={(e) => updateArticle(article.id, "category", e.target.value)}
                    placeholder="CATEGORÍA"
                  />
                </div>
                <div>
                  <Label>Título</Label>
                  <Input
                    value={article.title}
                    onChange={(e) => updateArticle(article.id, "title", e.target.value)}
                    placeholder="Título del artículo"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`image-enabled-${article.id}`}
                    checked={article.image?.enabled ?? true}
                    onChange={(e) =>
                      updateArticle(article.id, "image", {
                        ...article.image,
                        enabled: e.target.checked,
                      })
                    }
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor={`image-enabled-${article.id}`}>Incluir imagen</Label>
                </div>

                {article.image?.enabled && (
                  <>
                    <div>
                      <Label>Imagen del Artículo</Label>
                      <ImageUpload
                        value={article.image}
                        onChange={(image) => updateArticle(article.id, "image", image)}
                        articleId={article.id}
                      />
                    </div>
                  </>
                )}
              </div>

              <div>
                <Label>Contenido</Label>
                <Textarea
                  value={article.content}
                  onChange={(e) => updateArticle(article.id, "content", e.target.value)}
                  placeholder="Contenido del artículo..."
                  rows={4}
                />

                {/* Opciones de formato */}
                <div className="mt-3 p-3 border rounded-lg bg-gray-50">
                  <Label className="text-sm font-medium mb-2 block">Formato del texto</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs">Tamaño</Label>
                      <select
                        value={article.contentFormat?.fontSize || "medium"}
                        onChange={(e) =>
                          updateArticle(article.id, "contentFormat", {
                            ...article.contentFormat,
                            fontSize: e.target.value,
                          })
                        }
                        className="flex h-8 w-full rounded-md border border-input bg-background px-2 py-1 text-xs"
                      >
                        <option value="small">Pequeño</option>
                        <option value="medium">Mediano</option>
                        <option value="large">Grande</option>
                      </select>
                    </div>
                    <div>
                      <Label className="text-xs">Alineación</Label>
                      <select
                        value={article.contentFormat?.alignment || "left"}
                        onChange={(e) =>
                          updateArticle(article.id, "contentFormat", {
                            ...article.contentFormat,
                            alignment: e.target.value,
                          })
                        }
                        className="flex h-8 w-full rounded-md border border-input bg-background px-2 py-1 text-xs"
                      >
                        <option value="left">Izquierda</option>
                        <option value="center">Centro</option>
                        <option value="right">Derecha</option>
                        <option value="justify">Justificado</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`bold-${article.id}`}
                        checked={article.contentFormat?.bold ?? false}
                        onChange={(e) =>
                          updateArticle(article.id, "contentFormat", {
                            ...article.contentFormat,
                            bold: e.target.checked,
                          })
                        }
                        className="rounded border-gray-300"
                      />
                      <Label htmlFor={`bold-${article.id}`} className="text-xs">
                        Negrita
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`italic-${article.id}`}
                        checked={article.contentFormat?.italic ?? false}
                        onChange={(e) =>
                          updateArticle(article.id, "contentFormat", {
                            ...article.contentFormat,
                            italic: e.target.checked,
                          })
                        }
                        className="rounded border-gray-300"
                      />
                      <Label htmlFor={`italic-${article.id}`} className="text-xs">
                        Cursiva
                      </Label>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Link Section */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Link className="w-4 h-4" />
                  Link Externo (Opcional)
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={article.link?.text || ""}
                    onChange={(e) => updateArticleLink(article.id, "text", e.target.value)}
                    placeholder="Texto del link"
                  />
                  <Input
                    value={article.link?.url || ""}
                    onChange={(e) => updateArticleLink(article.id, "url", e.target.value)}
                    placeholder="https://ejemplo.com"
                  />
                </div>
              </div>

              {/* Quote Section */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Quote className="w-4 h-4" />
                  Cita (Opcional)
                </Label>
                <div className="space-y-2">
                  <Textarea
                    value={article.quote?.text || ""}
                    onChange={(e) => updateArticleQuote(article.id, "text", e.target.value)}
                    placeholder="Texto de la cita..."
                    rows={2}
                  />
                  <Input
                    value={article.quote?.author || ""}
                    onChange={(e) => updateArticleQuote(article.id, "author", e.target.value)}
                    placeholder="Autor de la cita"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Closing Phrase Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Quote className="w-5 h-5" />
            Frase de Cierre
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="closing-enabled"
              checked={data.closingPhrase?.enabled ?? true}
              onChange={(e) => updateClosingPhrase("enabled", e.target.checked)}
              className="rounded border-gray-300"
            />
            <Label htmlFor="closing-enabled">Incluir frase de cierre</Label>
          </div>

          {data.closingPhrase?.enabled && (
            <>
              <div>
                <Label>Texto de cierre</Label>
                <Textarea
                  value={data.closingPhrase?.text || ""}
                  onChange={(e) => updateClosingPhrase("text", e.target.value)}
                  placeholder="Gracias por leer nuestro newsletter. ¡Hasta la próxima!"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Tamaño de fuente</Label>
                  <select
                    value={data.closingPhrase?.style.fontSize || "medium"}
                    onChange={(e) => updateClosingPhraseStyle("fontSize", e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="small">Pequeño</option>
                    <option value="medium">Mediano</option>
                    <option value="large">Grande</option>
                  </select>
                </div>
                <div>
                  <Label>Alineación</Label>
                  <select
                    value={data.closingPhrase?.style.alignment || "center"}
                    onChange={(e) => updateClosingPhraseStyle("alignment", e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="left">Izquierda</option>
                    <option value="center">Centro</option>
                    <option value="right">Derecha</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Color del texto</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={data.closingPhrase?.style.color || "#666666"}
                      onChange={(e) => updateClosingPhraseStyle("color", e.target.value)}
                      className="w-16 h-10 p-1"
                    />
                    <Input
                      value={data.closingPhrase?.style.color || "#666666"}
                      onChange={(e) => updateClosingPhraseStyle("color", e.target.value)}
                      placeholder="#666666"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-6">
                  <input
                    type="checkbox"
                    id="closing-italic"
                    checked={data.closingPhrase?.style.italic ?? true}
                    onChange={(e) => updateClosingPhraseStyle("italic", e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="closing-italic">Texto en cursiva</Label>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Footer Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Footer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Texto del Footer</Label>
            <Input
              value={data.footer?.text || ""}
              onChange={(e) => updateFooter("text", e.target.value)}
              placeholder="© 2025 Tu Empresa. Todos los derechos reservados."
            />
          </div>

          {/* Estilos del Footer */}
          <div className="p-3 border rounded-lg bg-gray-50">
            <Label className="text-sm font-medium mb-3 block">Estilos del Footer</Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs">Color de fondo</Label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={data.footer?.style.backgroundColor || "#2d2d2d"}
                    onChange={(e) => updateFooterStyle("backgroundColor", e.target.value)}
                    className="w-16 h-8 p-1"
                  />
                  <Input
                    value={data.footer?.style.backgroundColor || "#2d2d2d"}
                    onChange={(e) => updateFooterStyle("backgroundColor", e.target.value)}
                    placeholder="#2d2d2d"
                    className="text-xs"
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs">Color del texto</Label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={data.footer?.style.textColor || "#ffffff"}
                    onChange={(e) => updateFooterStyle("textColor", e.target.value)}
                    className="w-16 h-8 p-1"
                  />
                  <Input
                    value={data.footer?.style.textColor || "#ffffff"}
                    onChange={(e) => updateFooterStyle("textColor", e.target.value)}
                    placeholder="#ffffff"
                    className="text-xs"
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs">Tamaño de fuente</Label>
                <select
                  value={data.footer?.style.fontSize || "medium"}
                  onChange={(e) => updateFooterStyle("fontSize", e.target.value)}
                  className="flex h-8 w-full rounded-md border border-input bg-background px-2 py-1 text-xs"
                >
                  <option value="small">Pequeño</option>
                  <option value="medium">Mediano</option>
                  <option value="large">Grande</option>
                </select>
              </div>
              <div>
                <Label className="text-xs">Espaciado</Label>
                <select
                  value={data.footer?.style.padding || "medium"}
                  onChange={(e) => updateFooterStyle("padding", e.target.value)}
                  className="flex h-8 w-full rounded-md border border-input bg-background px-2 py-1 text-xs"
                >
                  <option value="small">Compacto</option>
                  <option value="medium">Normal</option>
                  <option value="large">Amplio</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Links del Footer</Label>
              <Button onClick={addFooterLink} size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Agregar Link
              </Button>
            </div>

            {data.footer?.links?.map((link, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={link.text}
                  onChange={(e) => updateFooterLink(index, "text", e.target.value)}
                  placeholder="Texto del link"
                />
                <Input
                  value={link.url}
                  onChange={(e) => updateFooterLink(index, "url", e.target.value)}
                  placeholder="https://ejemplo.com"
                />
                <Button variant="ghost" size="sm" onClick={() => removeFooterLink(index)} className="text-red-500">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
