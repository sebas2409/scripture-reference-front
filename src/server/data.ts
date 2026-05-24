import type { ScriptureTarget } from '#/types/scripture.ts'
import { createServerFn } from '@tanstack/react-start'
import Scriptures from '#/data/scriptures.json'

// Types for your JSON structure
export interface VerseData extends ScriptureTarget {
  text: string
}

export const getChapterFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { book: string; chapter: number }) => {
    return { book: data.book.trim(), chapter: Number(data.chapter) }
  })
  .handler(async ({ data }) => {
    const allScriptures = Scriptures as VerseData[]

    // 3. Filter only the verses for the requested $book and $chapter
    const chapterVerses = allScriptures.filter(
      (v) => v.book === data.book && v.chapter === data.chapter,
    )

    if (chapterVerses.length === 0) {
      throw new Error('Chapter not found')
    }

    return chapterVerses
  })

export const getBookChaptersFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { book: string }) => {
    return { book: data.book.trim() }
  })
  .handler(async ({ data }) => {
    const allScriptures = Scriptures as VerseData[]

    // 1. Get all verses for this specific book
    const bookVerses = allScriptures.filter((v) => v.book === data.book)

    if (bookVerses.length === 0) {
      throw new Error('Book not found')
    }

    // 2. Extract unique chapter numbers using a Set, then sort them numerically
    const uniqueChapters = Array.from(
      new Set(bookVerses.map((v) => v.chapter)),
    ).sort((a, b) => a - b)

    return uniqueChapters
  })
