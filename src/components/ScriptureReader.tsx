import { useEffect, useRef, useState } from 'react'
import { Link2, Search } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { routeTransition } from '#/lib/motion.ts'
import type { ScriptureTarget } from '#/types/scripture.ts'
import type { VerseData } from '../server/data'

interface PopupState {
  text: string
  x: number
  y: number
  visible: boolean
}

interface ScriptureReaderProps {
  verses: VerseData[]
  activeCrossReference: ScriptureTarget | null
  onSearchText: (text: string) => void
  onCrossReferenceClick: (target: ScriptureTarget) => void
}

const hiddenPopup: PopupState = {
  text: '',
  x: 0,
  y: 0,
  visible: false,
}

export const ScriptureReader = ({
  verses,
  activeCrossReference,
  onSearchText,
  onCrossReferenceClick,
}: ScriptureReaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const selectionTimerRef = useRef<number | null>(null)
  const [popup, setPopup] = useState<PopupState>(hiddenPopup)
  const shouldReduceMotion = useReducedMotion()

  const hidePopup = () => {
    setPopup((current) => ({ ...current, visible: false }))
  }

  const handleMouseUp = () => {
    if (selectionTimerRef.current !== null) {
      window.clearTimeout(selectionTimerRef.current)
    }

    selectionTimerRef.current = window.setTimeout(() => {
      const selection = window.getSelection()
      const container = containerRef.current

      if (!selection || selection.rangeCount === 0 || !container) {
        hidePopup()
        return
      }

      const text = selection.toString().trim()
      const range = selection.getRangeAt(0)
      const selectionNode = range.commonAncestorContainer

      if (text.length <= 3 || !container.contains(selectionNode)) {
        hidePopup()
        return
      }

      const rect = range.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()
      const horizontalInset = 7 * 16
      const relativeX = Math.min(
        Math.max(
          rect.left - containerRect.left + rect.width / 2,
          horizontalInset,
        ),
        containerRect.width - horizontalInset,
      )

      setPopup({
        text,
        x: relativeX,
        y: rect.top - containerRect.top,
        visible: true,
      })
    }, 10)
  }

  useEffect(() => {
    const handleSelectionChange = () => {
      if (document.getSelection()?.isCollapsed) {
        hidePopup()
      }
    }

    document.addEventListener('selectionchange', handleSelectionChange)

    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange)
      if (selectionTimerRef.current !== null) {
        window.clearTimeout(selectionTimerRef.current)
      }
    }
  }, [])

  const searchSelectedPhrase = () => {
    onSearchText(popup.text)
    hidePopup()
    window.getSelection()?.removeAllRanges()
  }

  return (
    <div
      ref={containerRef}
      className="scripture-reader"
      onMouseUp={handleMouseUp}
    >
      <AnimatePresence initial={false}>
        {popup.visible && (
          <motion.div
            key="selection-toolbar"
            className="selection-toolbar"
            style={{ left: popup.x, top: popup.y }}
            role="toolbar"
            aria-label="Selected text actions"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : routeTransition}
          >
            <button
              type="button"
              className="selection-toolbar__button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={searchSelectedPhrase}
            >
              <Search size={16} strokeWidth={2} aria-hidden="true" />
              Search selected phrase
            </button>
            <span className="selection-toolbar__pointer" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>

      <ol className="scripture-reader__verses" aria-label="Chapter verses">
        {verses.map((verse) => {
          const isActiveCrossReference =
            activeCrossReference?.book === verse.book &&
            activeCrossReference.chapter === verse.chapter &&
            activeCrossReference.verse === verse.verse

          return (
            <li
              key={`${verse.book}-${verse.chapter}-${verse.verse}`}
              className={
                isActiveCrossReference
                  ? 'scripture-verse scripture-verse--active'
                  : 'scripture-verse'
              }
            >
              <div className="scripture-verse__rail">
                <span className="scripture-verse__number" aria-hidden="true">
                  {verse.verse}
                </span>
                <button
                  type="button"
                  className="scripture-verse__action"
                  aria-label={`Find cross-references for verse ${verse.verse}`}
                  aria-pressed={isActiveCrossReference}
                  title={`Find cross-references for verse ${verse.verse}`}
                  onClick={() =>
                    onCrossReferenceClick({
                      book: verse.book,
                      chapter: verse.chapter,
                      verse: verse.verse,
                    })
                  }
                >
                  <Link2 size={15} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              <p className="scripture-verse__text">
                <span className="sr-only">Verse {verse.verse}. </span>
                {verse.text}
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
