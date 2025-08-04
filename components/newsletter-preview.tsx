import type { NewsletterData } from "@/app/page"

interface NewsletterPreviewProps {
  data: NewsletterData
  fullSize?: boolean
}

export function NewsletterPreview({ data, fullSize = false }: NewsletterPreviewProps) {
  const containerClass = fullSize ? "max-w-[650px] mx-auto font-sans" : "w-full font-sans text-xs"

  const containerStyle = {
    backgroundColor: data.colors.background,
  }

  const headerClass = fullSize ? "text-center py-6 px-6" : "text-center py-3 px-3"

  const titleClass = fullSize ? "text-4xl font-bold mb-3 tracking-tight" : "text-lg font-bold mb-1 tracking-tight"

  const titleStyle = {
    color: data.colors.textPrimary,
  }

  const dateClass = fullSize ? "text-base mb-6" : "text-xs mb-3"
  const dateStyle = {
    color: data.colors.textSecondary,
  }

  const coverImageClass = fullSize
    ? "w-full h-48 object-cover rounded-xl mb-6"
    : "w-full h-24 object-cover rounded-lg mb-3"

  const contentClass = fullSize ? "px-6 pb-6" : "px-3 pb-3"

  const articleClass = fullSize ? "border border-gray-200 rounded-xl mb-5" : "border border-gray-200 rounded-lg mb-3"

  const articleStyle = {
    backgroundColor: data.colors.cardBackground,
    borderLeftColor: data.colors.primary,
    borderLeftWidth: fullSize ? "4px" : "2px",
  }

  const articleContentClass = fullSize ? "p-6" : "p-3"

  const categoryClass = fullSize
    ? "text-sm font-semibold uppercase tracking-wide mb-4"
    : "text-xs font-semibold uppercase tracking-wide mb-2"

  const categoryStyle = {
    color: data.colors.primary,
  }

  const articleTitleClass = fullSize ? "text-2xl font-bold mb-3 leading-tight" : "text-sm font-bold mb-2 leading-tight"

  const articleTitleStyle = {
    color: data.colors.textPrimary,
  }

  const articleTextClass = fullSize ? "text-base leading-relaxed mb-4" : "text-xs leading-relaxed mb-2"

  const articleTextStyle = {
    color: data.colors.textSecondary,
  }

  const imageClass = fullSize ? "w-full h-auto rounded-lg mb-4" : "w-full h-auto rounded mb-2"

  const quoteClass = fullSize ? "border-l-4 p-4 my-4 rounded-lg italic" : "border-l-2 p-2 my-2 rounded italic"

  const quoteStyle = {
    backgroundColor: data.colors.background,
    borderLeftColor: data.colors.primary,
  }

  const linkStyle = {
    color: data.colors.primary,
  }

  const footerClass = fullSize ? "p-6 text-center mt-6" : "p-3 text-center mt-3"
  const footerStyle = {
    backgroundColor: data.colors.textPrimary,
    color: data.colors.cardBackground,
  }

  return (
    <div className={containerClass} style={containerStyle}>
      {/* Header */}
      <div className={headerClass}>
        {data.headerMode === "title-date" ? (
          <>
            <h1 className={titleClass} style={titleStyle}>
              {data.title}
            </h1>
            <p className={dateClass} style={dateStyle}>
              {data.date}
            </p>
            {data.coverImage && (
              <img src={data.coverImage || "/placeholder.svg"} alt="Imagen de portada" className={coverImageClass} />
            )}
          </>
        ) : (
          <>
            {data.coverImage ? (
              <img
                src={data.coverImage || "/placeholder.svg"}
                alt="Imagen de portada"
                className={fullSize ? "w-full h-72 object-cover rounded-xl" : "w-full h-32 object-cover rounded-lg"}
              />
            ) : (
              <>
                <h1 className={titleClass} style={titleStyle}>
                  {data.title}
                </h1>
                <p className={dateClass} style={dateStyle}>
                  {data.date}
                </p>
              </>
            )}
          </>
        )}
      </div>

      {/* Content */}
      <div className={contentClass}>
        {data.articles.map((article) => (
          <div key={article.id} className={articleClass} style={articleStyle}>
            <div className={articleContentClass}>
              <p className={categoryClass} style={categoryStyle}>
                {article.category}
              </p>
              {article.image?.enabled && article.image.url && (
                <img
                  src={article.image.url || "/placeholder.svg"}
                  alt={article.title}
                  className={`w-full object-cover rounded ${fullSize ? "mb-4" : "mb-2"} ${
                    fullSize
                      ? article.image.height === "small"
                        ? "h-32"
                        : article.image.height === "medium"
                          ? "h-48"
                          : article.image.height === "large"
                            ? "h-64"
                            : "h-auto"
                      : article.image.height === "small"
                        ? "h-16"
                        : article.image.height === "medium"
                          ? "h-24"
                          : article.image.height === "large"
                            ? "h-32"
                            : "h-auto"
                  }`}
                />
              )}
              <h2 className={articleTitleClass} style={articleTitleStyle}>
                {article.title}
              </h2>
              <p
                className={`${articleTextClass} ${
                  fullSize
                    ? article.contentFormat?.fontSize === "small"
                      ? "text-sm"
                      : article.contentFormat?.fontSize === "large"
                        ? "text-lg"
                        : "text-base"
                    : "text-xs"
                }`}
                style={{
                  ...articleTextStyle,
                  textAlign: article.contentFormat?.alignment || "left",
                  fontWeight: article.contentFormat?.bold ? "bold" : "normal",
                  fontStyle: article.contentFormat?.italic ? "italic" : "normal",
                }}
              >
                {article.content}
              </p>

              {article.quote && (
                <div className={quoteClass} style={quoteStyle}>
                  <p className="mb-2">"{article.quote.text}"</p>
                  <p className="font-semibold" style={{ color: data.colors.textPrimary }}>
                    — {article.quote.author}
                  </p>
                </div>
              )}

              {article.link && (
                <p>
                  <a
                    href={article.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                    className="font-semibold hover:underline"
                  >
                    {article.link.text} →
                  </a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Closing Phrase */}
      {data.closingPhrase?.enabled && (
        <div className={fullSize ? "px-6 py-4" : "px-3 py-2"}>
          <p
            className={`${
              fullSize
                ? data.closingPhrase.style.fontSize === "small"
                  ? "text-sm"
                  : data.closingPhrase.style.fontSize === "large"
                    ? "text-lg"
                    : "text-base"
                : "text-xs"
            }`}
            style={{
              textAlign: data.closingPhrase.style.alignment || "center",
              color: data.closingPhrase.style.color || "#666666",
              fontStyle: data.closingPhrase.style.italic ? "italic" : "normal",
              margin: 0,
            }}
          >
            {data.closingPhrase.text}
          </p>
        </div>
      )}

      {/* Footer */}
      {data.footer && (
        <div
          className={`text-center mt-6 ${
            fullSize
              ? data.footer.style.padding === "small"
                ? "p-4"
                : data.footer.style.padding === "large"
                  ? "p-8"
                  : "p-6"
              : "p-3"
          }`}
          style={{
            backgroundColor: data.footer.style.backgroundColor || "#2d2d2d",
            color: data.footer.style.textColor || "#ffffff",
          }}
        >
          <p
            className={`mb-4 ${
              fullSize
                ? data.footer.style.fontSize === "small"
                  ? "text-xs"
                  : data.footer.style.fontSize === "large"
                    ? "text-base"
                    : "text-sm"
                : "text-xs"
            }`}
          >
            {data.footer.text}
          </p>
          {data.footer.links && data.footer.links.length > 0 && (
            <div className="flex justify-center gap-4 flex-wrap">
              {data.footer.links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hover:underline ${
                    fullSize
                      ? data.footer.style.fontSize === "small"
                        ? "text-xs"
                        : data.footer.style.fontSize === "large"
                          ? "text-base"
                          : "text-sm"
                      : "text-xs"
                  }`}
                  style={{ color: data.footer.style.textColor || "#ffffff" }}
                >
                  {link.text}
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
