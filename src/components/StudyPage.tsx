import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronRight, LibraryBig, ListOrdered } from 'lucide-react'
import { AppShell } from './AppShell'
import { ScriptureReader } from './ScriptureReader'
import { BOOK_NAMES, SCRIPTURE_VOLUMES } from '#/types/scripture.ts'
import type { ScriptureTarget } from '#/types/scripture.ts'
import type { VerseData } from '../server/data'
import { ResultsSidebar } from '#/components/Sidebar.tsx'

interface StudyPageProps {
  book: string
  chapter: number | string
  verses: VerseData[]
}

export const StudyPage = ({ book, chapter, verses }: StudyPageProps) => {
  const [activeSearch, setActiveSearch] = useState<string>('')
  const [activeCrossRef, setActiveCrossRef] = useState<ScriptureTarget | null>(
    null,
  )

  const handleSearchText = (text: string) => {
    setActiveCrossRef(null)
    setActiveSearch(text)
  }

  const handleCrossReferenceClick = (target: ScriptureTarget) => {
    setActiveSearch('')
    setActiveCrossRef(target)
  }

  // Get real names from our dictionary
  const volumeName = SCRIPTURE_VOLUMES[book] || 'Scriptures'
  const formattedBookName = BOOK_NAMES[book] || book.toUpperCase()

  return (
    <AppShell context={`${formattedBookName} ${chapter}`} workspace>
      <div className="study-workspace">
        <aside className="study-context" aria-label="Reading navigation">
          <div>
            <p className="study-context__eyebrow">{volumeName}</p>
            <h2 className="study-context__book">{formattedBookName}</h2>
            <p className="study-context__chapter">Chapter {chapter}</p>
          </div>

          <nav className="study-context__nav" aria-label="Scripture navigation">
            <Link to="/" className="study-context__link">
              <LibraryBig size={17} strokeWidth={1.75} aria-hidden="true" />
              Library
            </Link>
            <Link
              to="/scriptures/$book"
              params={{ book }}
              className="study-context__link"
            >
              <ListOrdered size={17} strokeWidth={1.75} aria-hidden="true" />
              Chapters
            </Link>
          </nav>
        </aside>

        <main id="main-content" className="study-reader-scroll">
          <div className="study-reader-frame">
            <header className="reader-header">
              <nav className="reader-breadcrumb" aria-label="Breadcrumb">
                <Link to="/" className="reader-breadcrumb__link">
                  Library
                </Link>

                <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />

                <span>{volumeName}</span>

                <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />

                <Link
                  to="/scriptures/$book"
                  params={{ book }}
                  className="reader-breadcrumb__link reader-breadcrumb__current"
                >
                  {formattedBookName}
                </Link>
              </nav>

              <div className="reader-masthead">
                <div>
                  <p className="reader-masthead__eyebrow">{volumeName}</p>
                  <h1 className="reader-masthead__title">
                    {formattedBookName}
                  </h1>
                </div>
                <p className="reader-masthead__chapter">
                  <span>Chapter</span>
                  <strong>{chapter}</strong>
                </p>
              </div>

              <div className="reader-header__footer">
                <span>{verses.length} verses</span>
                <span aria-hidden="true">Select a phrase to search</span>
              </div>
            </header>

            <ScriptureReader
              verses={verses}
              activeCrossReference={activeCrossRef}
              onSearchText={handleSearchText}
              onCrossReferenceClick={handleCrossReferenceClick}
            />
          </div>
        </main>

        <ResultsSidebar
          activeSearch={activeSearch}
          activeCrossRef={activeCrossRef}
        />
      </div>
    </AppShell>
  )
}
