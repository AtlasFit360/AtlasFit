<script lang="ts">
  import logo from './assets/atlas-fit-logo.webp'

  let { class: className = '' }: { class?: string } = $props()
</script>

<span class="relative inline-block shrink-0 overflow-hidden rounded-full {className}">
  <img
    src={logo}
    alt="Atlas Fit"
    class="absolute top-[-8.2%] left-[-52.8%] h-auto w-[205.4%] max-w-none"
  />
</span>
