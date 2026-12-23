import { describe, expect, it } from 'vitest'
import { SESSION_QUERY_OPTIONS } from './sessionQueryOptions'

describe('SESSION_QUERY_OPTIONS', () => {
  it('keeps a session question list fixed while it is in use and discards it as soon as the screen is left', () => {
    expect(SESSION_QUERY_OPTIONS).toEqual({
      staleTime: Infinity,
      gcTime: 0,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    })
  })
})
