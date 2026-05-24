export interface ScriptureTarget {
  book: string
  chapter: number
  verse: string
}

// utils/scriptureMap.ts

export const SCRIPTURE_VOLUMES: Record<string, string> = {
  // Book of Mormon
  '1-ne': 'Book of Mormon',
  '2-ne': 'Book of Mormon',
  jacob: 'Book of Mormon',
  enos: 'Book of Mormon',
  jarom: 'Book of Mormon',
  omni: 'Book of Mormon',
  'w-of-m': 'Book of Mormon',
  mosiah: 'Book of Mormon',
  alma: 'Book of Mormon',
  hel: 'Book of Mormon',
  '3-ne': 'Book of Mormon',
  '4-ne': 'Book of Mormon',
  morm: 'Book of Mormon',
  ether: 'Book of Mormon',
  moro: 'Book of Mormon',

  // Pearl of Great Price
  moses: 'Pearl of Great Price',
  abr: 'Pearl of Great Price',
  'js-m': 'Pearl of Great Price',
  'js-h': 'Pearl of Great Price',
  'a-of-f': 'Pearl of Great Price',

  // Doctrine and Covenants
  dc: 'Doctrine and Covenants',

  // New Testament
  matt: 'New Testament',
  mark: 'New Testament',
  luke: 'New Testament',
  john: 'New Testament',
  acts: 'New Testament',
  rom: 'New Testament',
  '1-cor': 'New Testament',
  '2-cor': 'New Testament',
  gal: 'New Testament',
  eph: 'New Testament',
  phil: 'New Testament',
  col: 'New Testament',
  '1-thes': 'New Testament',
  '2-thes': 'New Testament',
  '1-tim': 'New Testament',
  '2-tim': 'New Testament',
  titus: 'New Testament',
  philem: 'New Testament',
  heb: 'New Testament',
  james: 'New Testament',
  '1-pet': 'New Testament',
  '2-pet': 'New Testament',
  '1-john': 'New Testament',
  '2-john': 'New Testament',
  '3-john': 'New Testament',
  jude: 'New Testament',
  rev: 'New Testament',

  // Old Testament (Ejemplos principales, puedes agregar los que falten)
  gen: 'Old Testament',
  ex: 'Old Testament',
  lev: 'Old Testament',
  num: 'Old Testament',
  deut: 'Old Testament',
  josh: 'Old Testament',
  judg: 'Old Testament',
  ruth: 'Old Testament',
  '1-sam': 'Old Testament',
  '2-sam': 'Old Testament',
  '1-kgs': 'Old Testament',
  '2-kgs': 'Old Testament',
  isa: 'Old Testament',
  jer: 'Old Testament',
  ps: 'Old Testament',
  prov: 'Old Testament',
  // ... (completa los del AT según las abreviaturas de tu JSON)
}

// Opcional pero muy recomendado: Un mapa para los nombres bonitos
export const BOOK_NAMES: Record<string, string> = {
  '1-ne': '1 Nephi',
  '2-ne': '2 Nephi',
  gen: 'Genesis',
  matt: 'Matthew',
  dc: 'Doctrine and Covenants',
  // ...
}

export const LIBRARY = [
  {
    volume: 'Book of Mormon',
    books: [
      { id: '1-ne', name: '1 Nephi' },
      { id: '2-ne', name: '2 Nephi' },
      { id: 'jacob', name: 'Jacob' },
      { id: 'enos', name: 'Enos' },
      { id: 'jarom', name: 'Jarom' },
      { id: 'omni', name: 'Omni' },
      { id: 'w-of-m', name: 'Words of Mormon' },
      { id: 'mosiah', name: 'Mosiah' },
      { id: 'alma', name: 'Alma' },
      { id: 'hel', name: 'Helaman' },
      { id: '3-ne', name: '3 Nephi' },
      { id: '4-ne', name: '4 Nephi' },
      { id: 'morm', name: 'Mormon' },
      { id: 'ether', name: 'Ether' },
      { id: 'moro', name: 'Moroni' },
    ],
  },
  {
    volume: 'New Testament',
    books: [
      { id: 'matt', name: 'Matthew' },
      { id: 'mark', name: 'Mark' },
      { id: 'luke', name: 'Luke' },
      { id: 'john', name: 'John' },
      { id: 'acts', name: 'Acts' },
      { id: 'rom', name: 'Romans' },
      { id: '1-cor', name: '1 Corinthians' },
      { id: '2-cor', name: '2 Corinthians' },
      { id: 'gal', name: 'Galatians' },
      { id: 'eph', name: 'Ephesians' },
      { id: 'phil', name: 'Philippians' },
      { id: 'col', name: 'Colossians' },
      { id: '1-thes', name: '1 Thessalonians' },
      { id: '2-thes', name: '2 Thessalonians' },
      { id: '1-tim', name: '1 Timothy' },
      { id: '2-tim', name: '2 Timothy' },
      { id: 'titus', name: 'Titus' },
      { id: 'philem', name: 'Philemon' },
      { id: 'heb', name: 'Hebrews' },
      { id: 'james', name: 'James' },
      { id: '1-pet', name: '1 Peter' },
      { id: '2-pet', name: '2 Peter' },
      { id: '1-john', name: '1 John' },
      { id: '2-john', name: '2 John' },
      { id: '3-john', name: '3 John' },
      { id: 'jude', name: 'Jude' },
      { id: 'rev', name: 'Revelation' },
    ],
  },
  {
    volume: 'Doctrine and Covenants',
    books: [{ id: 'dc', name: 'Doctrine and Covenants' }],
  },
  {
    volume: 'Pearl of Great Price',
    books: [
      { id: 'moses', name: 'Moses' },
      { id: 'abr', name: 'Abraham' },
      { id: 'js-m', name: 'Joseph Smith—Matthew' },
      { id: 'js-h', name: 'Joseph Smith—History' },
      { id: 'a-of-f', name: 'Articles of Faith' },
    ],
  },
]
