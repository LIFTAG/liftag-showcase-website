// The rack shows load and reps. The logger, notebook and chart plot the
// volume of those same sets, including the visitor's set when available.
export const pulldownHistory = [[40, 8], [40, 9], [42.5, 8], [45, 7], [45, 8], [47.5, 8]] as const

export function setHistory(volume?: number) {
  const values = pulldownHistory.map(([kg, reps]) => kg * reps)
  if (volume !== undefined) values.push(volume)
  const min = Math.min(...values)
  const range = Math.max(...values) - min
  return values.map((value, i) => [i / (values.length - 1), (value - min) / range] as const)
}
