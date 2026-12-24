// Both the paper graph and the logger use the same sample sessions.
export function setHistory(volume?: number) {
  const values = [280, 300, 290, 330, 355, 360, 355, 380]
  if (volume !== undefined) values.push(volume)
  const min = Math.min(...values)
  const range = Math.max(...values) - min
  return values.map((value, i) => [i / (values.length - 1), (value - min) / range] as const)
}
