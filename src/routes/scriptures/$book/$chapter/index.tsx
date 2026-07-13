import { createFileRoute } from '@tanstack/react-router'
import { AppShell } from '#/components/AppShell.tsx'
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
    <AppShell context="Unable to open chapter">
      <main id="main-content" className="route-error">
        <p className="route-error__eyebrow">Reading unavailable</p>
        <h1 className="route-error__title">
          This chapter could not be opened.
        </h1>
        <p className="route-error__message">{error.message}</p>
      </main>
    </AppShell>
  ),

  component: ChapterRouteComponent,
})

function ChapterRouteComponent() {
  const { verses } = Route.useLoaderData()
  const { book, chapter } = Route.useParams()

  return <StudyPage verses={verses} book={book} chapter={chapter} />
}
