export interface Point3D {
  x: number
  y: number
  z: number
}

/** Spreads points evenly over a sphere along a spiral. */
export function createSpherePoints(count: number, radius: number): Point3D[] {
  return Array.from({ length: count }, (_, index) => {
    const phi = Math.acos(-1 + (2 * index + 1) / count)
    const theta = Math.sqrt((count + 1) * Math.PI) * phi
    return {
      x: radius * Math.cos(theta) * Math.sin(phi),
      y: radius * Math.sin(theta) * Math.sin(phi),
      z: radius * Math.cos(phi),
    }
  })
}

/** Rotates a point around the X axis, then around the Y axis (angles in radians). */
export function rotatePoint({ x, y, z }: Point3D, angleX: number, angleY: number): Point3D {
  const rotatedY = y * Math.cos(angleX) - z * Math.sin(angleX)
  const rotatedZ = y * Math.sin(angleX) + z * Math.cos(angleX)
  return {
    x: x * Math.cos(angleY) + rotatedZ * Math.sin(angleY),
    y: rotatedY,
    z: rotatedZ * Math.cos(angleY) - x * Math.sin(angleY),
  }
}
