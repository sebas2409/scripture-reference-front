import { createFileRoute, Link } from '@tanstack/react-router'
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
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
      <header className="flex-none h-14 border-b border-gray-200 px-6 flex items-center justify-between bg-white z-10 sticky top-0">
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

      <main className="flex-1 flex justify-center p-6 sm:p-12">
        <div className="max-w-5xl w-full bg-white p-8 sm:p-14 rounded-2xl shadow-sm border border-gray-100">
          <div className="mb-10 border-b border-gray-100 pb-8">
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6 font-medium">
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>

              <ChevronIcon />

              <span className="text-gray-400 select-none">{volumeName}</span>

              <ChevronIcon />

              <span className="text-gray-900 font-semibold">
                {formattedBookName}
              </span>
            </nav>

            <h1 className="text-5xl font-extrabold tracking-tight font-serif text-gray-900">
              {formattedBookName}
            </h1>
            <p className="text-gray-500 mt-3 text-lg">
              Select a chapter from the {volumeName} to start reading.
            </p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4 sm:gap-5">
            {chapters.map((chapter) => (
              <Link
                key={chapter}
                to="/scriptures/$book/$chapter"
                params={{ book, chapter: chapter.toString() }}
                className="aspect-square flex items-center justify-center text-xl font-semibold text-gray-700 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                {chapter}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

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
