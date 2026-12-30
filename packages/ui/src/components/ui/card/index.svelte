<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cn } from '../../../utils'
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props()
</script>

<div class={cn('rounded-3xl bg-card text-card-foreground', className)} {...rest}>
  {@render children?.()}
</div>
