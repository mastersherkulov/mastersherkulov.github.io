/** Date of rendering. Hydration reuses it, so a page generated earlier keeps its text. */
export function useToday() {
  return useState('today', () => new Date().toISOString())
}
