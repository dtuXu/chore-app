export const COLOR_PALETTE = [
  '#3B82F6', // blue-500
  '#10B981', // emerald-500
  '#EF4444', // red-500
  '#F59E0B', // amber-500
  '#8B5CF6', // violet-500
  '#EC4899', // pink-500
  '#06B6D4', // cyan-500
  '#84CC16', // lime-500
  '#F97316', // orange-500
  '#6366F1', // indigo-500
  '#14B8A6', // teal-500
  '#E11D48', // rose-600
]

export function getNextColor(members) {
  const usedColors = new Set(members.map((m) => m.color))
  const next = COLOR_PALETTE.find((c) => !usedColors.has(c))
  return next || COLOR_PALETTE[members.length % COLOR_PALETTE.length]
}
