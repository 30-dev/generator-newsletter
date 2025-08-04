"use client"

import { useState } from "react"
import { NewsletterForm } from "@/components/newsletter-form"
import { NewsletterPreview } from "@/components/newsletter-preview"
import { TemplateManager } from "@/components/template-manager"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Eye, Edit, Settings } from "lucide-react"

export interface NewsletterData {
  title: string
  date: string
  coverImage?: string
  headerMode: "title-date" | "cover-only"
  colors: {
    primary: string
    background: string
    cardBackground: string
    textPrimary: string
    textSecondary: string
  }
  articles: Array<{
    id: string
    category: string
    title: string
    content: string
    contentFormat: {
      bold: boolean
      italic: boolean
      fontSize: "small" | "medium" | "large"
      alignment: "left" | "center" | "right" | "justify"
    }
    image?: {
      url: string
      height: "small" | "medium" | "large" | "auto"
      enabled: boolean
    }
    link?: {
      url: string
      text: string
    }
    quote?: {
      text: string
      author: string
    }
  }>
  closingPhrase?: {
    text: string
    enabled: boolean
    style: {
      fontSize: "small" | "medium" | "large"
      alignment: "left" | "center" | "right"
      italic: boolean
      color: string
    }
  }
  footer?: {
    text: string
    links: Array<{
      text: string
      url: string
    }>
    style: {
      backgroundColor: string
      textColor: string
      fontSize: "small" | "medium" | "large"
      padding: "small" | "medium" | "large"
    }
  }
}

// Configuración por defecto
const getDefaultData = (): NewsletterData => ({
  title: "W-NEWS",
  date: new Date().toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }),
  coverImage: "",
  headerMode: "title-date",
  colors: {
    primary: "#4a90e2",
    background: "#f5f5f5",
    cardBackground: "#ffffff",
    textPrimary: "#2d2d2d",
    textSecondary: "#666666",
  },
  articles: [
    {
      id: "1",
      category: "NOTICIAS",
      title: "Título del Artículo",
      content: "Contenido del artículo aquí...",
      contentFormat: {
        bold: false,
        italic: false,
        fontSize: "medium",
        alignment: "left",
      },
      image: {
        url: "/placeholder.svg?height=300&width=500",
        height: "medium",
        enabled: true,
      },
    },
  ],
  closingPhrase: {
    text: "Gracias por leer nuestro newsletter. ¡Hasta la próxima!",
    enabled: true,
    style: {
      fontSize: "medium",
      alignment: "center",
      italic: true,
      color: "#666666",
    },
  },
  footer: {
    text: "© 2025 Tu Empresa. Todos los derechos reservados.",
    links: [
      { text: "Sitio Web", url: "https://tuempresa.com" },
      { text: "Contacto", url: "mailto:contacto@tuempresa.com" },
    ],
    style: {
      backgroundColor: "#2d2d2d",
      textColor: "#ffffff",
      fontSize: "medium",
      padding: "medium",
    },
  },
})

export default function NewsletterGenerator() {
  const [newsletterData, setNewsletterData] = useState<NewsletterData>(getDefaultData())

  const generateHTML = () => {
    const html = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${newsletterData.title}</title>
    <style>
        body { margin: 0; padding: 0; font-family: 'Cirka', Arial, sans-serif; }
        .container { max-width: 650px; margin: 0 auto; background-color: ${newsletterData.colors.background}; }
        .header { text-align: center; padding: 24px 24px 12px; }
        .header h1 { margin: 0 0 12px; font-size: 40px; color: ${newsletterData.colors.textPrimary}; letter-spacing: -1px; }
        .header p { margin: 0 0 24px; font-size: 16px; color: ${newsletterData.colors.textSecondary}; }
        .cover-image { width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 24px; }
        .cover-image-full { width: 100%; height: 300px; object-fit: cover; border-radius: 12px; }
        .content { padding: 0 24px 24px; }
        .article { background-color: ${newsletterData.colors.cardBackground}; border: 1px solid #e0e0e0; border-left: 4px solid ${newsletterData.colors.primary}; border-radius: 12px; margin-bottom: 20px; }
        .article-content { padding: 24px; }
        .category { margin: 0 0 16px; font-size: 14px; color: ${newsletterData.colors.primary}; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
        .article img { width: 100%; height: auto; border-radius: 8px; margin-bottom: 16px; }
        .article h2 { margin: 0 0 12px; font-size: 28px; color: ${newsletterData.colors.textPrimary}; line-height: 1.6; letter-spacing: -0.5px; }
        .article p { margin: 0 0 20px; color: ${newsletterData.colors.textSecondary}; line-height: 1.6; }
        .article a { color: ${newsletterData.colors.primary}; text-decoration: none; font-weight: 600; }
        .article a:hover { text-decoration: underline; }
        .quote { background-color: ${newsletterData.colors.background}; border-left: 4px solid ${newsletterData.colors.primary}; padding: 16px; margin: 16px 0; border-radius: 8px; font-style: italic; }
        .quote-author { font-weight: 600; margin-top: 8px; color: ${newsletterData.colors.textPrimary}; }
        .article-img-small { width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 16px; }
        .article-img-medium { width: 100%; height: 250px; object-fit: cover; border-radius: 8px; margin-bottom: 16px; }
        .article-img-large { width: 100%; height: 350px; object-fit: cover; border-radius: 8px; margin-bottom: 16px; }
        .article-img-auto { width: 100%; height: auto; border-radius: 8px; margin-bottom: 16px; }
        .content-small { font-size: 14px; }
        .content-medium { font-size: 16px; }
        .content-large { font-size: 18px; }
        .text-left { text-align: left; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .text-justify { text-align: justify; }
        .closing-phrase { padding: 24px; text-align: center; }
        .closing-small { font-size: 14px; }
        .closing-medium { font-size: 16px; }
        .closing-large { font-size: 18px; }
        .footer { color: ${newsletterData.footer?.style.textColor || "#ffffff"}; text-align: center; margin-top: 24px; }
        .footer-small { padding: 16px; font-size: 12px; }
        .footer-medium { padding: 24px; font-size: 14px; }
        .footer-large { padding: 32px; font-size: 16px; }
        .footer p { margin: 0 0 16px; }
        .footer-links { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; }
        .footer-links a { color: ${newsletterData.footer?.style.textColor || "#ffffff"}; text-decoration: none; }
        .footer-links a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="650" class="container">
        <tbody>
            <tr>
                <td class="header">
                    ${
                      newsletterData.headerMode === "title-date"
                        ? `
                        <h1>${newsletterData.title}</h1>
                        <p>${newsletterData.date}</p>
                        ${newsletterData.coverImage ? `<img src="${newsletterData.coverImage}" alt="Imagen de portada" class="cover-image" />` : ""}
                    `
                        : `
                        ${
                          newsletterData.coverImage
                            ? `<img src="${newsletterData.coverImage}" alt="Imagen de portada" class="cover-image-full" />`
                            : `
                            <h1>${newsletterData.title}</h1>
                            <p>${newsletterData.date}</p>
                        `
                        }
                    `
                    }
                </td>
            </tr>
            <tr>
                <td class="content">
                    ${newsletterData.articles
                      .map(
                        (article) => `
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" class="article">
                        <tbody>
                            <tr>
                                <td class="article-content">
                                    <p class="category">${article.category}</p>
                                    ${article.image?.enabled && article.image.url ? `<img src="${article.image.url}" alt="${article.title}" class="article-img-${article.image.height}" />` : ""}
                                    <h2>${article.title}</h2>
                                    <p class="content-${article.contentFormat.fontSize} text-${article.contentFormat.alignment}" style="${article.contentFormat.bold ? "font-weight: bold;" : ""} ${article.contentFormat.italic ? "font-style: italic;" : ""}">${article.content}</p>
                                    ${
                                      article.quote
                                        ? `
                                    <div class="quote">
                                        "${article.quote.text}"
                                        <div class="quote-author">— ${article.quote.author}</div>
                                    </div>
                                    `
                                        : ""
                                    }
                                    ${article.link ? `<p><a href="${article.link.url}" target="_blank" rel="noopener noreferrer">${article.link.text}</a></p>` : ""}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    `,
                      )
                      .join("")}
                </td>
            </tr>
            ${
              newsletterData.closingPhrase?.enabled
                ? `
            <tr>
                <td class="closing-phrase text-${newsletterData.closingPhrase.style.alignment}">
                    <p class="closing-${newsletterData.closingPhrase.style.fontSize}" style="color: ${newsletterData.closingPhrase.style.color}; ${newsletterData.closingPhrase.style.italic ? "font-style: italic;" : ""}">${newsletterData.closingPhrase.text}</p>
                </td>
            </tr>
            `
                : ""
            }
            ${
              newsletterData.footer
                ? `
            <tr>
                <td class="footer footer-${newsletterData.footer.style.padding}" style="background-color: ${newsletterData.footer.style.backgroundColor};">
                    <p>${newsletterData.footer.text}</p>
                    <div class="footer-links">
                        ${newsletterData.footer.links.map((link) => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.text}</a>`).join("")}
                    </div>
                </td>
            </tr>
            `
                : ""
            }
        </tbody>
    </table>
</body>
</html>`

    const blob = new Blob([html], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "newsletter.html"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleLoadTemplate = (templateData: NewsletterData) => {
    setNewsletterData(templateData)
  }

  const handleReset = () => {
    setNewsletterData(getDefaultData())
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Generador de Newsletter</h1>
          <p className="text-gray-600">Crea newsletters profesionales fácilmente</p>
        </div>

        <Tabs defaultValue="edit" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="edit" className="flex items-center gap-2">
              <Edit className="w-4 h-4" />
              Editar
            </TabsTrigger>
            <TabsTrigger value="templates" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Plantillas
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Vista Previa
            </TabsTrigger>
          </TabsList>

          <TabsContent value="edit">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Configuración del Newsletter</CardTitle>
                </CardHeader>
                <CardContent>
                  <NewsletterForm data={newsletterData} onChange={setNewsletterData} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Vista Previa Rápida</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg overflow-hidden">
                    <NewsletterPreview data={newsletterData} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="templates">
            <div className="max-w-4xl mx-auto">
              <TemplateManager currentData={newsletterData} onLoadTemplate={handleLoadTemplate} onReset={handleReset} />
            </div>
          </TabsContent>

          <TabsContent value="preview">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Vista Previa Completa</CardTitle>
                <Button onClick={generateHTML} className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Descargar HTML
                </Button>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg overflow-hidden bg-white">
                  <NewsletterPreview data={newsletterData} fullSize />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
