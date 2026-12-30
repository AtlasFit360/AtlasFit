<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'
  import { cn } from '../../../utils'
  let { class: className, value = $bindable(), ...rest }: HTMLInputAttributes = $props()
</script>

<input
  bind:value
  class={cn(
    'h-12 w-full rounded-full border border-input bg-transparent px-5 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50',
    className
  )}
  {...rest}
/>
