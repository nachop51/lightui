import * as React from 'react'

export interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

export interface UseRippleResult {
  ripples: Ripple[]
  /**
   * Bind to `onClick` on the target element. Fires on click-release for mouse
   * (and tap-complete for touch), not on press — so a long press doesn't
   * trigger the ripple while the user is deciding whether to follow through.
   *
   * Keyboard activations (Space/Enter on a button) come through `onClick` with
   * `event.detail === 0`. For those, the ripple is centered on the element
   * since there's no real pointer location.
   */
  trigger: (event: React.MouseEvent<HTMLElement>) => void
}

const RIPPLE_DURATION_MS = 750

/**
 * Tracks a list of active ripples for an element. On `trigger`, computes the
 * pointer position relative to the target and spawns a ripple sized to the
 * larger element dimension × 2 (so it fully covers from any corner).
 *
 * Each ripple auto-cleans after the animation completes.
 */
export function useRipple(): UseRippleResult {
  const [ripples, setRipples] = React.useState<Ripple[]>([])
  const nextIdRef = React.useRef(0)
  const timeoutsRef = React.useRef<Array<ReturnType<typeof setTimeout>>>([])

  React.useEffect(
    () => () => {
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
    },
    [],
  )

  const trigger = React.useCallback((event: React.MouseEvent<HTMLElement>) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    // detail === 0 means the click was synthetic (keyboard activation).
    // Center the ripple in that case — there's no meaningful pointer location.
    const isSynthetic = event.detail === 0
    const cx = isSynthetic ? rect.left + rect.width / 2 : event.clientX
    const cy = isSynthetic ? rect.top + rect.height / 2 : event.clientY
    const x = cx - rect.left - size / 2
    const y = cy - rect.top - size / 2
    const id = nextIdRef.current++
    setRipples((current) => [...current, { id, x, y, size }])
    const timeoutId = setTimeout(() => {
      setRipples((current) => current.filter((r) => r.id !== id))
      timeoutsRef.current = timeoutsRef.current.filter((t) => t !== timeoutId)
    }, RIPPLE_DURATION_MS)
    timeoutsRef.current.push(timeoutId)
  }, [])

  return { ripples, trigger }
}
