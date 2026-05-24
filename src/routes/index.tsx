import { createFileRoute, Link } from '@tanstack/react-router'
import { LIBRARY } from '#/types/scripture.ts'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* --- TOP NAVIGATION BAR --- */}
      {/* Matches the app shell of the other pages */}
      <header className="flex-none h-14 border-b border-gray-200 px-6 flex items-center justify-between bg-white z-10 sticky top-0">
        <div className="font-bold text-lg flex items-center gap-1.5">
          <span className="text-gray-900">Scripture Study</span>
          <span className="text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded text-sm tracking-tight">
            AI
          </span>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 flex flex-col items-center py-12 px-6 sm:px-12">
        <div className="max-w-5xl w-full space-y-16">
          {/* Hero Section */}
          <div className="text-center space-y-6 pt-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-2">
              <SparklesIcon />
              Welcome to the future of study
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 tracking-tight">
              Scripture Study <span className="text-blue-600">AI</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover deep theological connections with AI-powered
              cross-references, hybrid semantic search, and clause
              deconstruction.
            </p>
          </div>

          {/* Features / Info */}
          <div className="grid md:grid-cols-2 gap-6 text-left pb-12 border-b border-gray-200">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <SearchIcon />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Free-text Semantic Search
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Highlight any phrase to immediately search the standard works
                using a hybrid Vector + Lexical engine.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <LinkIcon />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Clause Deconstruction
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Click the link icon next to any verse to automatically break it
                down by concept and find highly accurate cross-references.
              </p>
            </div>
          </div>

          {/* Library Section */}
          <div className="space-y-14 pb-12">
            {LIBRARY.map((section) => (
              <section key={section.volume}>
                {/* Volume Header */}
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">
                  {section.volume}
                </h2>

                {/* Books Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {section.books.map((book) => (
                    <Link
                      key={book.id}
                      to="/scriptures/$book"
                      params={{ book: book.id }}
                      className="group flex items-center justify-center text-center bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                    >
                      <span className="font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">
                        {book.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

// --- Icons ---

function SparklesIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
    </svg>
  )
}
