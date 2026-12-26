// Small helpers for the ink-comic look.

/** Deterministic "random" so drawings look hand-made but are identical every visit. */
export const seeded = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646

/** Readable text colour on top of a program's accent colour. */
export const onColor = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150 ? '#111' : '#fffdf8'
}

/** CSS variables for an accent colour and the text that sits on it. */
export const accentVars = (hex) => ({ '--accent': hex, '--on': onColor(hex) })

/** "#01", "#02"… for program "issues". */
export const issueNo = (i) => '#' + String(i + 1).padStart(2, '0')
