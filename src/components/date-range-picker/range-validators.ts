/**
 * Build a `validate` callback that enforces optional minRangeDays /
 * maxRangeDays bounds on a date range and composes with any user-supplied
 * validator.
 *
 * Both bounds are inclusive. Day counts are measured as a UTC delta so DST
 * transitions don't skew the count.
 */
type RangeShape<T> = { start: T; end: T }
type ValidateReturn = true | string | string[] | null | undefined

export function rangeLengthValidator<T>({
  minRangeDays,
  maxRangeDays,
  userValidate,
}: {
  minRangeDays?: number
  maxRangeDays?: number
  userValidate?: ((value: RangeShape<T>) => ValidateReturn) | undefined
}): (value: RangeShape<T>) => ValidateReturn {
  return (value) => {
    if (value) {
      const start = value.start as unknown as {
        toDate?: (tz: string) => Date
        year: number
        month: number
        day: number
      }
      const end = value.end as unknown as {
        toDate?: (tz: string) => Date
        year: number
        month: number
        day: number
      }
      const startDate = start.toDate
        ? start.toDate('UTC')
        : new Date(Date.UTC(start.year, start.month - 1, start.day))
      const endDate = end.toDate
        ? end.toDate('UTC')
        : new Date(Date.UTC(end.year, end.month - 1, end.day))
      const days =
        Math.round(
          (endDate.getTime() - startDate.getTime()) / 86_400_000,
        ) + 1
      if (minRangeDays != null && days < minRangeDays) {
        return `Range must be at least ${minRangeDays} day${minRangeDays === 1 ? '' : 's'}`
      }
      if (maxRangeDays != null && days > maxRangeDays) {
        return `Range cannot exceed ${maxRangeDays} day${maxRangeDays === 1 ? '' : 's'}`
      }
    }
    return userValidate ? userValidate(value) : null
  }
}
