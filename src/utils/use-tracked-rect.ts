import * as React from 'react'

export interface TrackedRect {
  left: number
  top: number
  width: number
  height: number
}

/**
 * Returns the bounding rect of a `selector`-matched element inside `containerRef`,
 * measured in the container's local coordinate space. Re-measures on every render
 * (via `useLayoutEffect`) and on container/sibling resize (via `ResizeObserver`).
 *
 * Used by sliding-thumb components (SegmentedControl, Tabs) to animate an
 * absolute-positioned indicator that follows the currently-active option.
 *
 * Returns `null` until the first measurement completes (one frame after mount).
 * Components should render the thumb conditionally on a non-null rect to avoid
 * a first-paint flash at `left: 0`.
 */
export function useTrackedRect(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string,
): TrackedRect | null {
  const [rect, setRect] = React.useState<TrackedRect | null>(null)

  const measure = React.useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const target = container.querySelector(selector) as HTMLElement | null
    if (!target) {
      setRect(null)
      return
    }
    const containerBox = container.getBoundingClientRect()
    const targetBox = target.getBoundingClientRect()
    const next: TrackedRect = {
      left: targetBox.left - containerBox.left,
      top: targetBox.top - containerBox.top,
      width: targetBox.width,
      height: targetBox.height,
    }
    setRect((prev) => {
      if (
        prev &&
        prev.left === next.left &&
        prev.top === next.top &&
        prev.width === next.width &&
        prev.height === next.height
      ) {
        return prev
      }
      return next
    })
  }, [containerRef, selector])

  React.useLayoutEffect(() => {
    measure()
  })

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const ro = new ResizeObserver(() => measure())
    ro.observe(container)
    // Observe every direct child too — when their sizes change (e.g. text
    // reflow), the active element's rect can shift even though the container
    // size is unchanged.
    Array.from(container.children).forEach((el) => {
      if (el instanceof HTMLElement) ro.observe(el)
    })

    // A library like Radix flips `data-state` on its child Trigger elements
    // without re-rendering the parent List. Watch for those attribute changes
    // so the thumb moves when the active descendant changes.
    const mo = new MutationObserver(() => measure())
    mo.observe(container, {
      subtree: true,
      attributes: true,
      attributeFilter: [
        'data-state',
        'data-active',
        'aria-checked',
        'aria-selected',
      ],
    })

    return () => {
      ro.disconnect()
      mo.disconnect()
    }
  }, [containerRef, measure])

  return rect
}

/**
 * Variant of `useTrackedRect` that returns the rect of an explicit `HTMLElement`
 * reference (not a selector). Useful for hover-tracking where the target is
 * derived from a mouseover event rather than a DOM query.
 */
export function useTrackedElementRect(
  containerRef: React.RefObject<HTMLElement | null>,
  target: HTMLElement | null,
): TrackedRect | null {
  const [rect, setRect] = React.useState<TrackedRect | null>(null)

  const measure = React.useCallback(() => {
    const container = containerRef.current
    if (!container || !target) {
      setRect(null)
      return
    }
    const containerBox = container.getBoundingClientRect()
    const targetBox = target.getBoundingClientRect()
    setRect({
      left: targetBox.left - containerBox.left,
      top: targetBox.top - containerBox.top,
      width: targetBox.width,
      height: targetBox.height,
    })
  }, [containerRef, target])

  React.useLayoutEffect(() => {
    measure()
  }, [measure])

  React.useEffect(() => {
    const container = containerRef.current
    if (!container || !target) return
    const ro = new ResizeObserver(measure)
    ro.observe(container)
    ro.observe(target)
    return () => ro.disconnect()
  }, [containerRef, target, measure])

  return rect
}
