import { createServerFn } from '@tanstack/react-start'

const PYTHON_API_URL = process.env.PYTHON_API_URL || 'http://127.0.0.1:8000/api'

export interface SearchResultItem {
  reference: string
  text: string
  final_score: number
  matched_query?: string
  query_type?: string
}

export interface CrossReferenceResponse {
  source_reference: string
  source_text: string
  references: SearchResultItem[]
}

export const searchScripturesFn = createServerFn({ method: 'POST' })
  .inputValidator((data: { query: string; limit?: number }) => {
    if (typeof data.query !== 'string' || data.query.trim() === '') {
      throw new Error('Query must be a non-empty string')
    }
    if (
      data.limit !== undefined &&
      (typeof data.limit !== 'number' || data.limit <= 0)
    ) {
      throw new Error('Limit must be a positive number')
    }
    return { query: data.query.trim(), limit: data.limit ?? 15 }
  })
  .handler(async ({ data }) => {
    const response = await fetch(`${PYTHON_API_URL}/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: data.query,
        limit: data.limit,
      }),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return (await response.json()) as SearchResultItem[]
  })

export const getCrossReferencesFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { book: string; chapter: number; verse: string }) => {
    if (!data.book || typeof data.chapter !== 'number' || !data.verse) {
      throw new Error('Invalid input: $book, $chapter, and verse are required')
    }
    return {
      book: data.book.trim(),
      chapter: data.chapter,
      verse: data.verse.trim(),
    }
  })
  .handler(async ({ data }) => {
    const { book, chapter, verse } = data
    const response = await fetch(
      `${PYTHON_API_URL}/cross-references/${book}/${chapter}/${verse}`,
    )

    if (!response.ok) {
      if (response.status === 404) throw new Error('Verse not found')
      throw new Error('Failed to fetch cross-references')
    }

    return (await response.json()) as CrossReferenceResponse
  })
