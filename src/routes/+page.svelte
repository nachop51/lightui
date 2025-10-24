<script lang="ts">
  // import type { ButtonColor, ButtonSize, ButtonShape } from '@/lib/components/button/index.svelte'
  // import type { InputColor, InputSize } from '@/lib/components/input/index.svelte'
  import { Input } from '@/lib/index.js'

  // const colors: ButtonColor[] = [
  //   'primary',
  //   'secondary',
  //   'accent',
  //   'neutral',
  //   'info',
  //   'error',
  //   'warning',
  //   'success',
  // ]

  // const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl', 'block', 'default']

  // const shapes: ButtonShape[] = ['square', 'circle', 'rectangle-wide', 'default']

  // const inputSizes: InputSize[] = ['xs', 'sm', 'md', 'lg', 'xl', 'default']
  // const inputColors: InputColor[] = [
  //   'primary',
  //   'secondary',
  //   'accent',
  //   'neutral',
  //   'info',
  //   'error',
  //   'warning',
  //   'success',
  //   'default',
  // ]
</script>

<p>Create your package using @sveltejs/package and preview/showcase your work with SvelteKit</p>
esto es re cool

<!-- <div class="flex flex-nowrap gap-2">
  <div class="flex flex-col gap-2">
    {#each inputSizes as size, i (size)}
      <Input
        inputSize={size}
        color="primary"
        placeholder={size}
        label={i % 2 ? `Input ${size}` : undefined}
      />
    {/each}
  </div>

  <div>
    {#each inputColors as color, i (color)}
      <Input
        inputSize="md"
        {color}
        placeholder={color}
        label={i % 2 ? `Input ${color}` : undefined}
      >
        {#snippet startContent()}
          <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              stroke-linejoin="round"
              stroke-linecap="round"
              stroke-width="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
        {/snippet}
        {#snippet endContent()}
          <kbd class="kbd kbd-sm">⌘</kbd>
          <kbd class="kbd kbd-sm">K</kbd>
        {/snippet}
      </Input>
    {/each}
  </div>
</div> -->

<form onsubmit={(e) => e.preventDefault()}>
  <Input
    color="primary"
    placeholder="Input"
    minlength={3}
    maxlength={10}
    required
    errorMessage="Must be 3 to 10 characters"
  />
  <Input
    color="primary"
    placeholder="Input"
    minlength={3}
    maxlength={10}
    required
    label="Input"
    errorMessage="Must be 3 to 10 characters"
  />

  <button type="submit">Submit</button>
</form>
<!--
<div>
  {#each colors as color (color + '-outline')}
    <Button variant="outline" {color} class="mr-2 mb-2">
      {color} outline
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-soft')}
    <Button variant="soft" {color} class="mr-2 mb-2">
      {color} soft
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-ghost')}
    <Button variant="ghost" {color} class="mr-2 mb-2">
      {color} ghost
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-link')}
    <Button variant="link" {color} class="mr-2 mb-2">
      {color} link
    </Button>
  {/each}
</div>

<div>
  {#each sizes as size (size)}
    <Button {size} class="mr-2 mb-2">
      {size}
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-disabled')}
    <Button {color} disabled={true} class="mr-2 mb-2">
      {color} disabled
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-disabled-soft')}
    <Button variant="soft" {color} disabled={true} class="mr-2 mb-2">
      {color} disabled soft
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-disabled-ghost')}
    <Button variant="ghost" {color} disabled={true} class="mr-2 mb-2">
      {color} disabled ghost
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-disabled-link')}
    <Button variant="link" {color} disabled={true} class="mr-2 mb-2">
      {color} disabled link
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-loading')}
    <Button {color} loading={true} class="mr-2 mb-2">
      {color} loading
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-loading-soft')}
    <Button variant="soft" {color} loading={true} class="mr-2 mb-2">
      {color} loading soft
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-loading-ghost')}
    <Button variant="ghost" {color} loading={true} class="mr-2 mb-2">
      {color} loading ghost
    </Button>
  {/each}
</div>

<div>
  {#each colors as color (color + '-loading-link')}
    <Button variant="link" {color} loading={true} class="mr-2 mb-2">
      {color} loading link
    </Button>
  {/each}
</div>

<div>
  {#each shapes as shape (shape)}
    <Button {shape} class="mr-2 mb-2">
      {shape}
    </Button>
  {/each}
</div>

<div>
  {#each shapes as shape (shape + '-outline')}
    <Button variant="outline" {shape} class="mr-2 mb-2">
      {shape} outline
    </Button>
  {/each}
</div>

<div>
  {#each shapes as shape (shape + '-soft')}
    <Button variant="soft" {shape} class="mr-2 mb-2">
      {shape} soft
    </Button>
  {/each}
</div>

<div>
  {#each shapes as shape (shape + '-ghost')}
    <Button variant="ghost" {shape} class="mr-2 mb-2">
      {shape} ghost
    </Button>
  {/each}
</div>

<div>
  {#each shapes as shape (shape + '-link')}
    <Button variant="link" {shape} class="mr-2 mb-2">
      {shape} link
    </Button>
  {/each}
</div>

<div>
  {#each shapes as shape (shape + '-wide-lg')}
    <Button size="lg" {shape} class="mr-2 mb-2">H</Button>
  {/each}
</div>

<div>
  {#each shapes as shape (shape + '-wide-xl')}
    <Button size="xl" {shape} class="mr-2 mb-2">H</Button>
  {/each}
</div> -->
