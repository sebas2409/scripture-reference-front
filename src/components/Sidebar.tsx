import { useEffect } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { searchScripturesFn, getCrossReferencesFn } from '../server/scriptures'
import type { ScriptureTarget } from '#/types/scripture.ts'

interface ResultsSidebarProps {
  activeSearch: string
  activeCrossRef: ScriptureTarget | null
}

export const ResultsSidebar = ({
  activeSearch,
  activeCrossRef,
}: ResultsSidebarProps) => {
  const searchMutation = useMutation({
    mutationFn: (query: string) => searchScripturesFn({ data: { query } }),
  })

  useEffect(() => {
    if (activeSearch) {
      searchMutation.mutate(activeSearch)
    }
  }, [activeSearch])

  const {
    data: crossRefData,
    isLoading: isLoadingCrossRef,
    isError,
    error,
  } = useQuery({
    queryKey: [
      'crossReferences',
      activeCrossRef?.book,
      activeCrossRef?.chapter,
      activeCrossRef?.verse,
    ],
    queryFn: () =>
      getCrossReferencesFn({
        data: {
          book: activeCrossRef!.book,
          chapter: activeCrossRef!.chapter,
          verse: activeCrossRef!.verse,
        },
      }),
    enabled: !!activeCrossRef, // Only runs if something is selected
    staleTime: 1000 * 60 * 10, // 10 minutes cache
  })

  return (
    <aside className="study-results" aria-label="Study results">
      <header className="study-results__header">
        <p className="study-results__eyebrow">Discovery</p>
        <h2 className="study-results__title">Study Panel</h2>
      </header>

      <div className="study-results__body">
        {/* --- FREE SEARCH PANEL --- */}
        {activeSearch && (
          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Searching for:</p>
            <blockquote className="italic border-l-4 border-blue-500 pl-2 mb-4 bg-blue-50 p-2 rounded">
              "{activeSearch}"
            </blockquote>

            {searchMutation.isPending && (
              <div className="animate-pulse flex space-x-4">
                <div className="flex-1 space-y-4 py-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
            )}

            {searchMutation.isError && (
              <p className="text-red-500">
                Error: {searchMutation.error.message}
              </p>
            )}

            {searchMutation.data?.map((item) => (
              <div
                key={item.reference}
                className="mb-4 bg-white p-3 rounded shadow-sm border border-gray-100"
              >
                <span className="font-semibold text-blue-700">
                  {item.reference}
                </span>
                <p className="text-sm mt-1">{item.text}</p>
                <div className="mt-2 text-xs text-gray-400">
                  Hybrid Score: {(item.final_score * 100).toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- CROSS REFERENCES PANEL --- */}
        {activeCrossRef && !activeSearch && (
          <div>
            <p className="text-sm text-gray-500 mb-2">Cross-references for:</p>
            <div className="font-bold text-lg mb-4 text-blue-800">
              {activeCrossRef.book} {activeCrossRef.chapter}:
              {activeCrossRef.verse}
            </div>

            {isLoadingCrossRef && (
              <p className="text-gray-500">
                Deconstructing and finding parallels...
              </p>
            )}

            {isError && <p className="text-red-500">Error: {error.message}</p>}

            {crossRefData?.references.map((item) => (
              <div
                key={item.reference}
                className="mb-4 bg-white p-3 rounded shadow-sm border border-gray-100"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-blue-700">
                    {item.reference}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded text-gray-500 border border-gray-200">
                    {item.query_type === 'clause' ? 'Clause' : 'Full Verse'}
                  </span>
                </div>
                <p className="text-sm mt-1 leading-relaxed">{item.text}</p>

                {item.matched_query && (
                  <div className="mt-3 text-xs bg-yellow-50 text-yellow-800 p-2 rounded border border-yellow-200 italic">
                    <span className="font-semibold not-italic">Match: </span> "
                    {item.matched_query}"
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
