<script module lang="ts">
  import { cn } from '@/lib/index.js'
  import { type VariantProps, tv } from 'tailwind-variants'
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements'
  import type { WithElementRef } from '@/lib/utils/fns.js'
  import type { Snippet } from 'svelte'

  export const buttonVariants = tv({
    base: 'btn',
    variants: {
      size: {
        xs: 'btn-xs',
        sm: 'btn-sm',
        md: 'btn-md',
        lg: 'btn-lg',
        xl: 'btn-xl',
        block: 'btn-block',
        default: '',
      },
      shape: {
        square: 'btn-square',
        circle: 'btn-circle',
        'rectangle-wide': 'btn-wide',
        default: '',
      },
      color: {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        accent: 'btn-accent',
        neutral: 'btn-neutral',
        info: 'btn-info',
        success: 'btn-success',
        warning: 'btn-warning',
        error: 'btn-error',
        default: '',
      },
      variant: {
        soft: 'btn-soft',
        outline: 'btn-outline',
        dash: 'btn-dash',
        active: 'btn-active',
        ghost: 'btn-ghost',
        link: 'btn-link',
        default: '',
      },
    },
  })

  export type ButtonVariant = VariantProps<typeof buttonVariants>['variant']
  export type ButtonSize = VariantProps<typeof buttonVariants>['size']
  export type ButtonColor = VariantProps<typeof buttonVariants>['color']
  export type ButtonShape = VariantProps<typeof buttonVariants>['shape']

  export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
    WithElementRef<HTMLAnchorAttributes> & {
      variant?: ButtonVariant
      size?: ButtonSize
      color?: ButtonColor
      shape?: ButtonShape
      disabled?: boolean
      loading?: boolean
      spinner?: Snippet<[]>
    }
</script>

<script lang="ts">
  let {
    ref = $bindable(null),
    children,
    size,
    color,
    shape,
    variant,
    disabled = false,
    loading = false,
    class: className = '',
    spinner,
    href,
    ...restProps
  }: ButtonProps = $props()

  const isDisabled = disabled || loading

  // Usar buttonVariants para que Tailwind detecte las combinaciones de clases
  const buttonStyles = cn(buttonVariants({ size, color, variant, shape }), className)
</script>

{#if href}
  <a
    bind:this={ref}
    class={buttonStyles}
    href={isDisabled ? undefined : href}
    aria-disabled={isDisabled}
    role={isDisabled ? 'link' : undefined}
    tabindex={isDisabled ? -1 : undefined}
    {...restProps}
  >
    {@render children?.()}
  </a>
{:else}
  <button bind:this={ref} class={buttonStyles} aria-disabled={isDisabled} {...restProps}>
    {#if loading}
      {#if spinner}
        {@render spinner()}
      {:else}
        <span class="loading loading-spinner"></span>
      {/if}
    {/if}
    {@render children?.()}
  </button>
{/if}
