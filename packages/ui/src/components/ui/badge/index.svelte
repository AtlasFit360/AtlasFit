<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cn } from '../../../utils'
  let { class: className, children, ...rest }: HTMLAttributes<HTMLSpanElement> = $props()
</script>

<span
  class={cn(
    'inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider',
    className
  )}
  {...rest}
>
  {@render children?.()}
</span>
