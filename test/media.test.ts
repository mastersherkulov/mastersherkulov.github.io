import { describe, expect, it } from 'vitest'
import { isImagePath, toMediaPath } from '../server/utils/media'

describe('isImagePath', () => {
  it.each(['projects/a1-b2.webp', 'photo.JPG', 'users/2026/me.png'])('accepts %s', (path) => {
    expect(isImagePath(path)).toBe(true)
  })

  it.each([
    '',
    '../secret.webp',
    'projects/../../admin.png',
    '//evil.com/a.png',
    'projects/a.svg',
    'projects/a.webp?x=1',
    'projects/a.html',
  ])('rejects "%s"', (path) => {
    expect(isImagePath(path)).toBe(false)
  })
})

describe('toMediaPath', () => {
  it('keeps only the path of a media URL', () => {
    expect(toMediaPath('https://portfly.me/media/users/me.webp')).toBe('/media/users/me.webp')
  })

  it('leaves other URLs unchanged', () => {
    expect(toMediaPath('https://example.com/me.webp')).toBe('https://example.com/me.webp')
  })
})
