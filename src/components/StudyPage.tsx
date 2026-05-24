import { useState } from 'react'
import { Link } from '@tanstack/react-router'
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
    <div className="flex w-full h-screen font-sans bg-white overflow-hidden text-gray-900">
      {/* --- MAIN CONTENT COLUMN --- */}
      <div className="flex-1 flex flex-col relative h-full min-w-0">
        {/* Top Navigation Bar */}
        <header className="flex-none h-14 border-b border-gray-200 px-6 flex items-center justify-between bg-white z-10">
          <Link
            to="/"
            className="font-bold text-lg flex items-center gap-1.5 hover:opacity-80 transition-opacity"
          >
            <span className="text-gray-900">Scripture Study</span>
            <span className="text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded text-sm tracking-tight">
              AI
            </span>
          </Link>
        </header>

        {/* Scrollable Reading Area */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <div className="max-w-3xl mx-auto px-8 pt-10 pb-24">
            {/* Header: Breadcrumbs & Chapter Title */}
            <header className="mb-12">
              {/* Breadcrumb Navigation */}
              <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-5 font-medium">
                <Link to="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>

                <ChevronIcon />

                <span className="text-gray-400 select-none">{volumeName}</span>

                <ChevronIcon />

                <Link
                  to="/scriptures/$book"
                  params={{ book }}
                  className="hover:text-blue-600 transition-colors"
                >
                  {formattedBookName}
                </Link>
              </nav>

              {/* Majestic Chapter Title */}
              <h1 className="text-5xl font-extrabold tracking-tight font-serif text-gray-900">
                {formattedBookName} {chapter}
              </h1>
            </header>

            {/* The Reader Component */}
            <ScriptureReader
              verses={verses}
              onSearchText={handleSearchText}
              onCrossReferenceClick={handleCrossReferenceClick}
            />
          </div>
        </main>
      </div>

      {/* --- SIDEBAR COLUMN --- */}
      <ResultsSidebar
        activeSearch={activeSearch}
        activeCrossRef={activeCrossRef}
      />
    </div>
  )
}

// Simple helper component for the breadcrumb arrows
function ChevronIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-300"
    >
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  )
}
