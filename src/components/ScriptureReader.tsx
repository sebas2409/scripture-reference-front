import { useState, useRef, useEffect } from 'react'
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
  onSearchText: (text: string) => void
  onCrossReferenceClick: (target: ScriptureTarget) => void
}

export const ScriptureReader = ({
  verses,
  onSearchText,
  onCrossReferenceClick,
}: ScriptureReaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [popup, setPopup] = useState<PopupState>({
    text: '',
    x: 0,
    y: 0,
    visible: false,
  })

  // Escuchar cuando el usuario termina de seleccionar texto
  const handleMouseUp = () => {
    // Pequeño timeout para asegurar que el DOM actualizó la selección
    setTimeout(() => {
      const selection = window.getSelection()
      const text = selection?.toString().trim()

      if (text && text.length > 3 && containerRef.current) {
        const range = selection!.getRangeAt(0)

        // Obtener coordenadas de la selección y del contenedor
        const rect = range.getBoundingClientRect()
        const containerRect = containerRef.current.getBoundingClientRect()

        // Calcular posición x e y *relativa* a nuestro contenedor
        const relativeX = rect.left - containerRect.left + rect.width / 2
        const relativeY = rect.top - containerRect.top

        setPopup({
          text,
          x: relativeX,
          y: relativeY,
          visible: true,
        })
      } else {
        setPopup((prev) => ({ ...prev, visible: false }))
      }
    }, 10)
  }

  // Ocultar el popup si el usuario hace clic en otro lado sin seleccionar nada
  useEffect(() => {
    const handleSelectionChange = () => {
      if (document.getSelection()?.isCollapsed) {
        setPopup((prev) => ({ ...prev, visible: false }))
      }
    }
    document.addEventListener('selectionchange', handleSelectionChange)
    return () =>
      document.removeEventListener('selectionchange', handleSelectionChange)
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative text-lg leading-relaxed text-gray-800"
      onMouseUp={handleMouseUp}
    >
      {/* Floating Tooltip (Estilo Medium) */}
      {popup.visible && (
        <div
          className="absolute z-50 flex flex-col items-center transform -translate-x-1/2 -translate-y-full pb-2 animate-in fade-in zoom-in-95 duration-200"
          style={{ left: popup.x, top: popup.y }}
        >
          <button
            onClick={() => {
              onSearchText(popup.text)
              setPopup({ ...popup, visible: false })
              window.getSelection()?.removeAllRanges()
            }}
            className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-xl text-sm font-medium hover:bg-gray-800 transition-colors cursor-pointer ring-1 ring-white/10"
          >
            {/* Search Icon SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            Search phrase
          </button>

          {/* Pequeño triángulo que apunta al texto */}
          <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-gray-900" />
        </div>
      )}

      {/* Renderizado de versículos */}
      <div className="space-y-6">
        {verses.map((v) => (
          <div
            key={`${v.book}-${v.chapter}-${v.verse}`}
            className="group flex gap-4 items-start"
          >
            <div className="flex flex-col items-center pt-1 w-8 shrink-0">
              <span className="text-gray-400 font-bold text-sm select-none">
                {v.verse}
              </span>

              {/* Cross-reference button */}
              <button
                onClick={() =>
                  onCrossReferenceClick({
                    book: v.book,
                    chapter: v.chapter,
                    verse: v.verse,
                  })
                }
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-blue-600 transition-all duration-200 mt-1.5 cursor-pointer bg-gray-50 hover:bg-blue-50 p-1.5 rounded-md"
                title="Find Cross-References"
              >
                {/* Link Icon SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
              </button>
            </div>

            <p className="flex-1 font-serif text-gray-800 leading-[1.8]">
              {v.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
