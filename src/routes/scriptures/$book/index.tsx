import { createFileRoute, Link } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import { AppShell } from '#/components/AppShell.tsx'
import { getBookChaptersFn } from '#/server/data.ts'
import { BOOK_NAMES, SCRIPTURE_VOLUMES } from '#/types/scripture.ts'

export const Route = createFileRoute('/scriptures/$book/')({
  loader: async ({ params }) => {
    const chapters = await getBookChaptersFn({
      data: { book: params.book },
    })
    return { chapters }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { chapters } = Route.useLoaderData()
  const { book } = Route.useParams()

  const volumeName = SCRIPTURE_VOLUMES[book] || 'Scriptures'
  const formattedBookName = BOOK_NAMES[book] || book.toUpperCase()

  return (
    <AppShell context={`${volumeName} / ${formattedBookName}`}>
      <main id="main-content" className="book-page">
        <div className="book-page__inner">
          <nav className="editorial-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="editorial-breadcrumb__link">
              Library
            </Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{volumeName}</span>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <span className="editorial-breadcrumb__current">
              {formattedBookName}
            </span>
          </nav>

          <header className="book-masthead">
            <div>
              <p className="library-eyebrow">{volumeName}</p>
              <h1 className="book-masthead__title">{formattedBookName}</h1>
              <p className="book-masthead__intro">
                Select a chapter to enter the reading workspace.
              </p>
            </div>
            <div
              className="book-masthead__count"
              aria-label={`${chapters.length} chapters`}
            >
              <span>{chapters.length}</span>
              <small>chapters</small>
            </div>
          </header>

          <section
            className="chapter-index"
            aria-labelledby="chapter-index-title"
          >
            <header className="chapter-index__header">
              <div>
                <p className="library-eyebrow">Reading index</p>
                <h2 id="chapter-index-title" className="chapter-index__title">
                  Chapters
                </h2>
              </div>
              <p className="chapter-index__instruction">
                Continue to scripture text and study tools
              </p>
            </header>

            <div className="chapter-grid">
              {chapters.map((chapter) => (
                <Link
                  key={chapter}
                  to="/scriptures/$book/$chapter"
                  params={{ book, chapter: chapter.toString() }}
                  className="chapter-tile"
                  aria-label={`Read ${formattedBookName} chapter ${chapter}`}
                >
                  <span className="chapter-tile__number">{chapter}</span>
                  <ChevronRight
                    className="chapter-tile__icon"
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </AppShell>
  )
}
