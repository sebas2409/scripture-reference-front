import { createFileRoute, Link } from '@tanstack/react-router'
import { ChevronRight, LibraryBig } from 'lucide-react'
import { AppShell } from '#/components/AppShell.tsx'
import { LIBRARY } from '#/types/scripture.ts'

export const Route = createFileRoute('/')({
  component: Home,
})

const totalBookCount = LIBRARY.reduce(
  (total, section) => total + section.books.length,
  0,
)

function getVolumeId(volume: string) {
  return `volume-${volume
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`
}

function Home() {
  return (
    <AppShell context="Scripture Library">
      <main id="main-content" className="library-page">
        <div className="library-page__inner">
          <aside className="library-directory">
            <p className="library-eyebrow">Collection</p>
            <h1 className="library-directory__title">Scripture Library</h1>
            <p className="library-directory__intro">
              Choose a book to begin reading and studying its chapters.
            </p>

            <nav
              className="library-directory__nav"
              aria-label="Scripture volumes"
            >
              {LIBRARY.map((section, index) => (
                <a
                  key={section.volume}
                  href={`#${getVolumeId(section.volume)}`}
                  className="library-directory__link"
                >
                  <span className="library-directory__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{section.volume}</span>
                  <span
                    className="library-directory__count"
                    aria-label={`${section.books.length} ${section.books.length === 1 ? 'book' : 'books'}`}
                  >
                    {section.books.length}
                  </span>
                </a>
              ))}
            </nav>

            <p className="library-directory__summary">
              <LibraryBig size={16} strokeWidth={1.75} aria-hidden="true" />
              {totalBookCount} books across {LIBRARY.length} volumes
            </p>
          </aside>

          <div className="library-catalog">
            {LIBRARY.map((section, volumeIndex) => (
              <section
                key={section.volume}
                id={getVolumeId(section.volume)}
                className="volume-section"
                aria-labelledby={`${getVolumeId(section.volume)}-title`}
              >
                <header className="volume-section__header">
                  <div>
                    <p className="library-eyebrow">
                      Volume {String(volumeIndex + 1).padStart(2, '0')}
                    </p>
                    <h2
                      id={`${getVolumeId(section.volume)}-title`}
                      className="volume-section__title"
                    >
                      {section.volume}
                    </h2>
                  </div>
                  <p className="volume-section__count">
                    {section.books.length}{' '}
                    {section.books.length === 1 ? 'book' : 'books'}
                  </p>
                </header>

                <div className="book-grid">
                  {section.books.map((book, bookIndex) => (
                    <Link
                      key={book.id}
                      to="/scriptures/$book"
                      params={{ book: book.id }}
                      className="book-tile"
                    >
                      <span className="book-tile__index" aria-hidden="true">
                        {String(bookIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="book-tile__name">{book.name}</span>
                      <ChevronRight
                        className="book-tile__icon"
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </AppShell>
  )
}
