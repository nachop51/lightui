<script module lang="ts">
  import type { HTMLInputAttributes, HTMLInputTypeAttribute } from 'svelte/elements'
  import { tv, type VariantProps } from 'tailwind-variants'
  import { type WithElementRef } from '@/lib/utils/fns.js'

  export const inputVariants = tv({
    base: 'input validator',
    variants: {
      color: {
        primary: 'input-primary',
        secondary: 'input-secondary',
        accent: 'input-accent',
        neutral: 'input-neutral',
        info: 'input-info',
        error: 'input-error',
        warning: 'input-warning',
        success: 'input-success',
        default: '',
      },
      inputSize: {
        xs: 'input-xs',
        sm: 'input-sm',
        md: 'input-md',
        lg: 'input-lg',
        xl: 'input-xl',
        default: '',
      },
    },
  })

  export type InputColor = VariantProps<typeof inputVariants>['color']
  export type InputSize = VariantProps<typeof inputVariants>['inputSize']

  export type InputProps = WithElementRef<
    Omit<HTMLInputAttributes, 'type'> &
      (
        | { type: 'file'; files?: FileList }
        | { type?: Exclude<HTMLInputTypeAttribute, 'file'>; files?: undefined }
      )
  > & {
    /**
     * The size of the input. There is already a size prop, but this is internally used for the input element.
     */
    inputSize?: InputSize
    color?: InputColor
    label?: string
    startContent?: Snippet<[]>
    endContent?: Snippet<[]>
    errorMessage?: string
  }
</script>

<script lang="ts">
  import { cn } from '@/lib/utils/fns.js'
  import type { Snippet } from 'svelte'

  let {
    ref = $bindable(null),
    value = $bindable(),
    files = $bindable(),
    type,
    label,
    class: className,
    inputSize,
    color,
    startContent,
    endContent,
    errorMessage,
    ...restProps
  }: InputProps = $props()

  const inputStyles = cn(inputVariants({ inputSize, color }), className)
</script>

{#snippet input()}
  {#if type === 'file'}
    <input bind:this={ref} type="file" bind:files bind:value {...restProps} />
  {:else}
    <input bind:this={ref} {type} bind:value {...restProps} />
  {/if}
{/snippet}

{#snippet validationMessage()}
  {#if errorMessage && errorMessage.trim()}
    <p class="validator-hint hidden">
      {errorMessage}
    </p>
  {/if}
{/snippet}

{#if label && label.trim()}
  <label class="block w-full text-sm font-medium">
    <span class="mb-2 block">
      {label}
    </span>

    <div class={inputStyles}>
      {@render startContent?.()}

      {@render input()}

      {@render endContent?.()}
    </div>

    {@render validationMessage()}
  </label>
{:else}
  <div>
    <label class={inputStyles}>
      {@render startContent?.()}

      {@render input()}

      {@render endContent?.()}
    </label>

    {@render validationMessage()}
  </div>
{/if}
