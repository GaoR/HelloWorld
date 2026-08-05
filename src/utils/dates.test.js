import { afterEach, describe, expect, it, vi } from 'vitest'
import { formatDueDate, isOverdue } from './dates.js'

describe('date utilities', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('formats a date-only value for display without shifting the calendar day', () => {
    expect(formatDueDate('2026-08-06')).toBe('Aug 6, 2026')
  })

  it.each([
    [{ dueDate: '', completed: false }, false],
    [{ dueDate: '2026-08-04', completed: false }, true],
    [{ dueDate: '2026-08-05', completed: false }, false],
    [{ dueDate: '2026-08-04', completed: true }, false],
  ])('identifies overdue tasks correctly: %o', (task, expected) => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-05T12:00:00'))

    expect(isOverdue(task)).toBe(expected)
  })
})
