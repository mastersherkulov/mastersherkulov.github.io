const MS_PER_FRAME = 1300
const MIN_MOVE_MS = 700
const PAUSE_MS = 450
/** Stops closer than this share of the frame would only make the strip twitch. */
const MIN_MOVE = 0.1

/**
 * Keyframes that scroll a strip of photos, slowing down and pausing at every stop.
 * Offsets are measured in pixels from the top of the strip; the first stop is its start.
 */
export function createPhotoTour(stops: number[], frameHeight: number) {
  const distinctStops = stops.reduce<number[]>((kept, stop) => {
    const last = kept.at(-1)
    return last === undefined || stop - last >= frameHeight * MIN_MOVE ? [...kept, stop] : kept
  }, [])
  const steps = [{ time: 0, stop: distinctStops[0] ?? 0 }]
  let time = 0

  distinctStops.slice(1).forEach((stop, index) => {
    time += Math.max((stop - distinctStops[index]!) / frameHeight * MS_PER_FRAME, MIN_MOVE_MS)
    steps.push({ time, stop })
    time += PAUSE_MS
    steps.push({ time, stop })
  })

  return {
    duration: time,
    keyframes: steps.map(step => ({
      offset: time ? step.time / time : 0,
      transform: `translateY(${-step.stop}px)`,
      easing: 'ease-in-out',
    })),
  }
}
