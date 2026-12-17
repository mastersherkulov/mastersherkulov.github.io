import type { ShallowRef } from 'vue'
import type { Point3D } from '~/utils/sphere'

const SPHERE_RADIUS = 337
const PERSPECTIVE = 1800
const MAX_SPEED = 0.5
const POINTER_DAMPING = 5
const SPEED_BASE = 450
const SPEED_LIMIT = 675
const INITIAL_OFFSET = { x: 22, y: 22 }
const DEGREE = Math.PI / 180

/** Spins the container's children as a sphere that follows the pointer. */
export function useTagSphere(container: Readonly<ShallowRef<HTMLElement | null>>) {
  let tags: HTMLElement[] = []
  let points: Point3D[] = []
  let offset = INITIAL_OFFSET
  let frame = 0

  function followPointer({ clientX, clientY }: PointerEvent) {
    const bounds = container.value?.getBoundingClientRect()
    if (!bounds) return
    offset = {
      x: (clientX - (bounds.left + bounds.width / 2)) / POINTER_DAMPING,
      y: (clientY - (bounds.top + bounds.height / 2)) / POINTER_DAMPING,
    }
  }

  function render() {
    tags.forEach((tag, index) => {
      const { x, y, z } = points[index]!
      const scale = PERSPECTIVE / (PERSPECTIVE + z)
      tag.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`
      tag.style.opacity = Math.min(scale ** 2 - 0.25, 1).toFixed(3)
    })
  }

  function spin() {
    const toAngle = (distance: number) =>
      Math.max(-SPEED_LIMIT, Math.min(distance, SPEED_LIMIT)) / SPEED_BASE * MAX_SPEED * DEGREE
    points = points.map(point => rotatePoint(point, toAngle(offset.y), -toAngle(offset.x)))
    render()
    frame = requestAnimationFrame(spin)
  }

  onMounted(() => {
    tags = [...container.value?.children ?? []] as HTMLElement[]
    points = createSpherePoints(tags.length, SPHERE_RADIUS)
    render()

    if (prefersReducedMotion()) return
    window.addEventListener('pointermove', followPointer, { passive: true })
    frame = requestAnimationFrame(spin)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', followPointer)
    cancelAnimationFrame(frame)
  })
}
