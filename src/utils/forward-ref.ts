import * as React from 'react'

export type As<Props = any> = React.ElementType<Props>

type RightJoinProps<Source, Override> = Omit<Source, keyof Override> & Override

/**
 * Polymorphic component signature. The default rendered element is
 * `DefaultElement` (usually a string like `'button'`), but callers can pass
 * `as={Something}` to swap the element while keeping the component's own
 * props typed correctly.
 *
 * Shape adapted from `@heroui/system-rsc`'s `MergeWithAs`, simplified for
 * single-package use.
 */
export interface LightUIComponent<
  DefaultElement extends As,
  Props extends object = {},
> {
  <AsElement extends As = DefaultElement>(
    props: { as?: AsElement } & RightJoinProps<
      React.ComponentPropsWithRef<AsElement>,
      Props
    >,
  ): React.ReactElement | null
  displayName?: string
}

type RenderFn<Props extends object> = (
  props: Props & { as?: As; children?: React.ReactNode },
  ref: React.Ref<any>,
) => React.ReactElement | null

/**
 * Drop-in typed wrapper around `React.forwardRef` that produces a
 * polymorphic component supporting the `as` prop.
 *
 * Usage:
 *   export const Button = forwardRef<'button', ButtonProps>((props, ref) => { ... })
 */
export function forwardRef<DefaultElement extends As, Props extends object = {}>(
  render: RenderFn<Props>,
): LightUIComponent<DefaultElement, Props> {
  return React.forwardRef(render as never) as unknown as LightUIComponent<
    DefaultElement,
    Props
  >
}
