import { useEffect } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  AlertCircle,
  BookOpenText,
  Compass,
  Link2,
  RotateCcw,
  Search,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { getCrossReferencesFn, searchScripturesFn } from '../server/scriptures'
import type { SearchResultItem } from '../server/scriptures'
import { BOOK_NAMES } from '#/types/scripture.ts'
import type { ScriptureTarget } from '#/types/scripture.ts'
import {
  panelVariants,
  resultItemVariants,
  resultListVariants,
  scoreTransition,
} from '#/lib/motion.ts'

interface ResultsSidebarProps {
  activeSearch: string
  activeCrossRef: ScriptureTarget | null
}

interface PanelFeedbackProps {
  icon: ReactNode
  title: string
  message: string
  tone?: 'neutral' | 'error'
  onRetry?: () => void
}

interface ResultCardProps {
  item: SearchResultItem
  showQueryContext?: boolean
  shouldReduceMotion: boolean
}

function getMatchPercentage(score: number) {
  return Math.min(Math.max(score * 100, 0), 100)
}

function getQueryTypeLabel(queryType?: string) {
  if (!queryType) return 'Passage'
  if (queryType === 'clause') return 'Clause'
  return queryType.replaceAll('_', ' ')
}

function PanelFeedback({
  icon,
  title,
  message,
  tone = 'neutral',
  onRetry,
}: PanelFeedbackProps) {
  return (
    <div
      className={
        tone === 'error'
          ? 'study-feedback study-feedback--error'
          : 'study-feedback'
      }
      role={tone === 'error' ? 'alert' : 'status'}
    >
      <span className="study-feedback__icon" aria-hidden="true">
        {icon}
      </span>
      <h3 className="study-feedback__title">{title}</h3>
      <p className="study-feedback__message">{message}</p>
      {onRetry && (
        <button
          type="button"
          className="study-feedback__action"
          onClick={onRetry}
        >
          <RotateCcw size={15} strokeWidth={1.9} aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  )
}

function ResultsLoading({ label }: { label: string }) {
  return (
    <div className="study-loading" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div className="study-loading__list" aria-hidden="true">
        {[0, 1, 2].map((item) => (
          <div key={item} className="study-loading__card">
            <span className="study-loading__line study-loading__line--short" />
            <span className="study-loading__line" />
            <span className="study-loading__line study-loading__line--medium" />
          </div>
        ))}
      </div>
    </div>
  )
}

function ResultCard({
  item,
  showQueryContext = false,
  shouldReduceMotion,
}: ResultCardProps) {
  const matchPercentage = getMatchPercentage(item.final_score)

  return (
    <article className="study-result">
      <header className="study-result__header">
        <h4 className="study-result__reference">{item.reference}</h4>
        {showQueryContext && (
          <span className="study-result__type">
            {getQueryTypeLabel(item.query_type)}
          </span>
        )}
      </header>

      <p className="study-result__text">{item.text}</p>

      {showQueryContext && item.matched_query && (
        <blockquote className="study-result__match">
          <span>Matched concept</span>
          {item.matched_query}
        </blockquote>
      )}

      <div className="study-result__score">
        <div className="study-result__score-label">
          <span>Match score</span>
          <span>{matchPercentage.toFixed(1)}%</span>
        </div>
        <div className="study-result__score-track" aria-hidden="true">
          <motion.span
            style={{ width: `${matchPercentage}%`, transformOrigin: 'left' }}
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : scoreTransition}
          />
        </div>
      </div>
    </article>
  )
}

export const ResultsSidebar = ({
  activeSearch,
  activeCrossRef,
}: ResultsSidebarProps) => {
  const shouldReduceMotion = Boolean(useReducedMotion())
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
    isError: isCrossRefError,
    refetch: refetchCrossReferences,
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
    enabled: !!activeCrossRef,
    staleTime: 1000 * 60 * 10,
  })

  const panelTitle = activeSearch
    ? 'Phrase Search'
    : activeCrossRef
      ? 'Cross-References'
      : 'Study Panel'
  const PanelIcon = activeSearch ? Search : activeCrossRef ? Link2 : Compass
  const activeBookName = activeCrossRef
    ? BOOK_NAMES[activeCrossRef.book] || activeCrossRef.book.toUpperCase()
    : ''
  const searchResults = searchMutation.data ?? []
  const crossReferenceResults = crossRefData?.references ?? []

  return (
    <aside className="study-results" aria-label="Study results">
      <header className="study-results__header">
        <span className="study-results__mark" aria-hidden="true">
          <PanelIcon size={18} strokeWidth={1.75} />
        </span>
        <div>
          <p className="study-results__eyebrow">Discovery</p>
          <h2 className="study-results__title">{panelTitle}</h2>
        </div>
      </header>

      <div className="study-results__body">
        <AnimatePresence initial={false} mode="wait">
          {!activeSearch && !activeCrossRef && (
            <motion.div
              key="empty"
              className="study-panel-state"
              variants={panelVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              animate="visible"
              exit={shouldReduceMotion ? undefined : 'exit'}
            >
              <PanelFeedback
                icon={<BookOpenText size={22} strokeWidth={1.6} />}
                title="No passage selected"
                message="Select scripture text or choose a verse to begin exploring related passages."
              />
            </motion.div>
          )}

          {activeSearch && (
            <motion.section
              key="phrase-search"
              className="study-panel"
              aria-labelledby="phrase-results-title"
              variants={panelVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              animate="visible"
              exit={shouldReduceMotion ? undefined : 'exit'}
            >
              <header className="study-panel__context">
                <p className="study-panel__context-label">
                  <Search size={14} strokeWidth={1.9} aria-hidden="true" />
                  Selected phrase
                </p>
                <blockquote className="study-panel__quote">
                  {activeSearch}
                </blockquote>
              </header>

              <div className="study-panel__section-header">
                <h3 id="phrase-results-title">Related passages</h3>
                {searchMutation.isSuccess && (
                  <span>{searchResults.length} results</span>
                )}
              </div>

              {searchMutation.isPending && (
                <ResultsLoading label="Searching for related passages" />
              )}

              {searchMutation.isError && (
                <PanelFeedback
                  icon={<AlertCircle size={21} strokeWidth={1.8} />}
                  title="Search unavailable"
                  message="The selected phrase could not be searched. Please try again."
                  tone="error"
                  onRetry={() => searchMutation.mutate(activeSearch)}
                />
              )}

              {searchMutation.isSuccess && searchResults.length === 0 && (
                <PanelFeedback
                  icon={<Search size={21} strokeWidth={1.7} />}
                  title="No related passages"
                  message="No results were returned for this phrase."
                />
              )}

              {searchResults.length > 0 && (
                <motion.ol
                  className="study-result-list"
                  aria-label="Phrase search results"
                  variants={resultListVariants}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                >
                  {searchResults.map((item, index) => (
                    <motion.li
                      key={`${item.reference}-${index}`}
                      variants={resultItemVariants}
                    >
                      <ResultCard
                        item={item}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    </motion.li>
                  ))}
                </motion.ol>
              )}
            </motion.section>
          )}

          {activeCrossRef && !activeSearch && (
            <motion.section
              key="cross-references"
              className="study-panel"
              aria-labelledby="cross-reference-results-title"
              variants={panelVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              animate="visible"
              exit={shouldReduceMotion ? undefined : 'exit'}
            >
              <header className="study-panel__context">
                <p className="study-panel__context-label">
                  <Link2 size={14} strokeWidth={1.9} aria-hidden="true" />
                  Source verse
                </p>
                <p className="study-panel__reference">
                  {crossRefData?.source_reference ||
                    `${activeBookName} ${activeCrossRef.chapter}:${activeCrossRef.verse}`}
                </p>
                {crossRefData?.source_text && (
                  <blockquote className="study-panel__source-text">
                    {crossRefData.source_text}
                  </blockquote>
                )}
              </header>

              <div className="study-panel__section-header">
                <h3 id="cross-reference-results-title">Related passages</h3>
                {crossRefData && (
                  <span>{crossReferenceResults.length} results</span>
                )}
              </div>

              {isLoadingCrossRef && (
                <ResultsLoading label="Finding cross-references" />
              )}

              {isCrossRefError && (
                <PanelFeedback
                  icon={<AlertCircle size={21} strokeWidth={1.8} />}
                  title="References unavailable"
                  message="Related passages could not be loaded. Please try again."
                  tone="error"
                  onRetry={() => void refetchCrossReferences()}
                />
              )}

              {crossRefData && crossReferenceResults.length === 0 && (
                <PanelFeedback
                  icon={<Link2 size={21} strokeWidth={1.7} />}
                  title="No cross-references"
                  message="No related passages were returned for this verse."
                />
              )}

              {crossReferenceResults.length > 0 && (
                <motion.ol
                  className="study-result-list"
                  aria-label="Cross-reference results"
                  variants={resultListVariants}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                >
                  {crossReferenceResults.map((item, index) => (
                    <motion.li
                      key={`${item.reference}-${index}`}
                      variants={resultItemVariants}
                    >
                      <ResultCard
                        item={item}
                        showQueryContext
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    </motion.li>
                  ))}
                </motion.ol>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </aside>
  )
}
