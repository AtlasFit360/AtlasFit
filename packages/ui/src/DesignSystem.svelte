<script lang="ts">
  import { Button } from './components/ui/button'
  import Badge from './components/ui/badge/index.svelte'
  import Card from './components/ui/card/index.svelte'
  import Input from './components/ui/input/index.svelte'

  let { area = 'Web' }: { area?: string } = $props()
</script>

<svelte:head>
  <title>Atlas Fit — {area}</title>
  <meta name="description" content="El sistema visual compartido de Atlas Fit." />
</svelte:head>

<div class="mx-auto max-w-[1200px] px-5 sm:px-8">
  <header class="flex h-24 items-center justify-between gap-4">
    <a
      href="#inicio"
      class="flex items-center gap-2 text-sm font-semibold tracking-tight"
      aria-label="Atlas Fit, inicio"
    >
      <span aria-hidden="true" class="grid grid-cols-3 gap-[2px]">
        {#each Array(9) as _}<span class="size-1.5 rounded-full bg-current"></span>{/each}
      </span>
      Atlas Fit
    </a>
    <nav aria-label="Navegación principal" class="hidden items-center gap-9 text-sm md:flex">
      <a class="hover:opacity-60" href="#identidad">Identidad</a>
      <a class="hover:opacity-60" href="#componentes">Componentes</a>
      <a class="hover:opacity-60" href="#estilo">Estilo</a>
    </nav>
    <Button href="#componentes">Explorar <span aria-hidden="true">↗</span></Button>
  </header>

  <main id="inicio">
    <section
      class="relative mt-6 flex min-h-[580px] flex-col overflow-hidden rounded-3xl bg-[#101514] p-7 text-[#f1efeb] shadow-[0_24px_50px_-28px_#0007] sm:p-10 md:min-h-[640px] md:p-14"
    >
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,#3a4a42_0%,transparent_48%),linear-gradient(145deg,#182622_0%,#0b0d0c_75%)]"
      ></div>
      <div class="relative flex items-start justify-between gap-4">
        <Badge class="border-white/20 bg-white/5">
          <span class="size-2 rounded-full bg-accent shadow-[0_0_10px_#d4ff35]"></span> Sistema
          visual
        </Badge>
        <span class="font-mono text-[10px] tracking-widest text-white/50">
          ATLAS FIT / {area.toUpperCase()}
        </span>
      </div>
      <div class="relative mt-auto grid items-end gap-8 py-16 md:grid-cols-[1.4fr_0.6fr]">
        <h1
          class="font-display text-[clamp(4.2rem,10vw,9rem)] leading-[0.88] uppercase tracking-[-0.025em]"
        >
          Movimiento.<br />Fuerza.<br />Progreso.
        </h1>
        <div class="max-w-xs pb-2 text-sm leading-relaxed text-white/65 sm:text-base">
          <p>Una identidad clara y enérgica para acompañar cada paso de tu entrenamiento.</p>
          <p class="mt-6 font-mono text-[10px] tracking-wider text-white/40">
            ATLAS FIT — DISEÑADO PARA AVANZAR
          </p>
        </div>
      </div>
      <div
        class="relative flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-5"
      >
        <span class="text-xs text-white/60">Un sistema. Muchas posibilidades.</span>
        <a
          href="#identidad"
          class="rounded-full border border-white/30 px-5 py-3 text-[10px] font-medium uppercase tracking-wider transition hover:bg-white hover:text-black"
        >
          Descubrir <span class="ml-3" aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <section id="identidad" class="py-24 md:py-36">
      <div class="mb-12 flex flex-wrap items-end justify-between gap-5">
        <h2 class="font-display text-6xl leading-none uppercase tracking-tight sm:text-8xl">
          Identidad.
        </h2>
        <p
          class="max-w-xs font-mono text-[10px] leading-relaxed tracking-wider text-muted-foreground uppercase"
        >
          Forma, contraste y ritmo<br />para una experiencia consistente
        </p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {#each
          [
            { name: 'Fondo', color: 'bg-background', code: '#F1EFEB', text: 'text-foreground' },
            { name: 'Tinta', color: 'bg-[#101010]', code: '#101010', text: 'text-white' },
            { name: 'Acento', color: 'bg-accent', code: '#D4FF35', text: 'text-black' },
            { name: 'Superficie', color: 'bg-card', code: '#FAF9F6', text: 'text-foreground' }
          ] as swatch
        }
          <div
            class="{swatch.color} {swatch.text} flex h-48 flex-col justify-between rounded-2xl border border-foreground/10 p-5"
          >
            <span class="text-sm font-medium">{swatch.name}</span><span
              class="font-mono text-xs opacity-60"
            >
              {swatch.code}
            </span>
          </div>
        {/each}
      </div>
    </section>

    <section id="componentes" class="pb-24 md:pb-36">
      <div class="mb-12 flex flex-wrap items-end justify-between gap-5">
        <h2 class="font-display text-6xl leading-none uppercase tracking-tight sm:text-8xl">
          Componentes.
        </h2>
        <p class="max-w-xs text-sm leading-relaxed text-muted-foreground">
          Elementos compartidos para construir experiencias coherentes en todo Atlas Fit.
        </p>
      </div>
      <div class="grid gap-6 lg:grid-cols-2">
        <Card
          class="flex min-h-72 flex-col justify-between bg-[#101010] p-8 text-[#f1efeb] sm:p-10"
        >
          <Badge class="w-fit border-white/20">
            <span class="size-2 rounded-full bg-accent"></span> Elementos compartidos
          </Badge>
          <div>
            <p class="font-display text-4xl uppercase">Listos para avanzar.</p>
            <p class="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
              Una base flexible para cada pantalla, desde la web hasta el panel.
            </p>
          </div>
        </Card>
        <div
          class="flex flex-col justify-between gap-8 rounded-3xl border border-border p-8 sm:p-10"
        >
          <div>
            <span class="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              01 / Acciones
            </span>
            <div class="mt-5 flex flex-wrap gap-3">
              <Button>Principal <span aria-hidden="true">↗</span></Button><Button variant="accent">
                Acento <span aria-hidden="true">→</span>
              </Button><Button variant="outline">Contorno</Button>
            </div>
          </div>
          <div>
            <label
              for="example-input"
              class="font-mono text-[10px] tracking-wider text-muted-foreground uppercase"
            >
              02 / Campo de texto
            </label><Input id="example-input" class="mt-4" placeholder="Escribí aquí" />
          </div>
        </div>
      </div>
    </section>

    <section id="estilo" class="mb-24 border-t border-border pt-10 md:mb-32">
      <div class="grid gap-6 md:grid-cols-[1fr_2fr]">
        <span class="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
          03 / Tipografía
        </span>
        <div>
          <p class="font-display text-5xl leading-none uppercase sm:text-7xl">
            Diseñado para<br />moverse.
          </p>
          <p class="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Títulos de alto impacto, texto claro y detalles monoespaciados. Una combinación
            funcional con carácter propio.
          </p>
        </div>
      </div>
    </section>
  </main>
  <footer
    class="flex flex-wrap items-center justify-between gap-4 border-t border-border py-8 text-xs text-muted-foreground"
  >
    <span class="font-semibold text-foreground">Atlas Fit</span><span
      class="font-mono text-[10px] uppercase tracking-wider"
    >
      Sistema visual / {area}
    </span>
  </footer>
</div>
