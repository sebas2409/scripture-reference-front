import { createFileRoute } from '@tanstack/react-router'
import { StudyPage } from '#/components/StudyPage.tsx'
import { getChapterFn } from '#/server/data.ts'

export const Route = createFileRoute('/scriptures/$book/$chapter/')({
  loader: async ({ params }) => {
    const verses = await getChapterFn({
      data: {
        book: params.book,
        chapter: Number(params.chapter),
      },
    })
    return { verses }
  },

  errorComponent: ({ error }) => (
    <div className="p-10 text-red-600 font-bold">Error: {error.message}</div>
  ),

  component: ChapterRouteComponent,
})

function ChapterRouteComponent() {
  const { verses } = Route.useLoaderData()
  const { book, chapter } = Route.useParams()

  return <StudyPage verses={verses} book={book} chapter={chapter} />
}
