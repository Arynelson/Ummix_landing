// Pixel art of the cover (Edy's award site): trophy and audience bars as lists of squares.
const TROPHY = [
  '....XXXXXXXX....',
  'XXXXXXXXXXXXXXXX',
  'X..XXXXXXXXXX..X',
  'X..XXXXXXXXXX..X',
  '.X.XXXXXXXXXX.X.',
  '..XXXXXXXXXXXX..',
  '....XXXXXXXX....',
  '.....XXXXXX.....',
  '......XXXX......',
  '.......XX.......',
  '.......XX.......',
  '......XXXX......',
  '.....XXXXXX.....',
  '....XXXXXXXX....',
  '....XXXXXXXX....',
  '................',
]
const TROPHY_CELL = 16
const BASE_ROW = 11

export const TROPHY_SIZE = TROPHY.length * TROPHY_CELL
export const SPECTRUM = { width: 720, height: 360, cell: 12 }

export function heroTrophy() {
  return TROPHY.flatMap((row, y) => [...row].flatMap((mark, x) => {
    if (mark !== 'X') return []
    const shine = (y === 2 || y === 3) && x === 5
    const tone = shine ? 'shine' : y >= BASE_ROW ? 'base' : 'cup'
    return [{ x: x * TROPHY_CELL + 2, y: y * TROPHY_CELL + 2, tone }]
  }))
}

export function heroSpectrum() {
  const { width, height, cell } = SPECTRUM
  const columns = width / cell
  return Array.from({ length: columns }, (_, column) => {
    const growth = (column / columns) ** 1.35
    const wave = 0.55 + 0.45 * Math.sin(column * 0.9) * Math.cos(column * 0.31)
    const squares = Math.max(1, Math.round((height / cell) * growth * wave))
    return Array.from({ length: squares }, (_, row) => row)
      .filter((row) => (column * 7 + row * 3) % 11 !== 0)
      .map((row) => ({ x: column * cell, y: height - (row + 1) * cell }))
  }).flat()
}
