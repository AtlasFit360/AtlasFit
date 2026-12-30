<script lang="ts">
  import Logo from '@packages/ui/logo'

  const sections = [
    {
      number: '01',
      title: 'ENTRENAMIENTOS',
      description: 'Tu espacio para organizar el movimiento y construir una rutina a tu medida.'
    },
    {
      number: '02',
      title: 'PROGRESO',
      description: 'Un lugar para seguir tu recorrido y celebrar cada paso que das.'
    },
    {
      number: '03',
      title: 'TU PERFIL',
      description: 'Tus datos y objetivos, reunidos en un solo lugar.'
    }
  ]
</script>

<svelte:head>
  <title>Mi espacio | Atlas Fit</title>
  <meta name="description" content="Tu espacio personal en Atlas Fit." />
</svelte:head>

<div class="min-h-screen bg-[#f1efeb] text-[#101010]">
  <header class="border-b border-[#dcdad5]">
    <div
      class="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:px-10 lg:px-16"
    >
      <a href="/" class="flex items-center gap-3" aria-label="Atlas Fit, inicio">
        <Logo class="size-14 sm:size-16" />
        <span class="font-display text-xl tracking-wide">ATLAS FIT</span>
      </a>
      <div class="flex items-center gap-3 sm:gap-5">
        <a href="/login" class="text-xs font-bold sm:text-sm">Ingresar</a>
        <a
          href="/registro"
          class="rounded-full bg-[#101010] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#343430] sm:px-6"
        >
          CREAR CUENTA <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </header>

  <main class="mx-auto max-w-[1440px] px-5 py-8 sm:px-10 sm:py-12 lg:px-16">
    <div
      class="mb-8 flex items-center justify-between gap-4 font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-[#77766f]"
    >
      <span>ATLAS FIT / MI ESPACIO</span>
      <span class="hidden sm:inline">TU CAMINO EMPIEZA ACÁ</span>
    </div>

    <section
      class="relative overflow-hidden rounded-[28px] bg-[#101010] px-7 py-10 text-[#f1efeb] sm:px-12 sm:py-14 lg:px-16"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-40 -right-28 size-[500px] rounded-full border border-white/10"
      ></div>
      <div class="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <p
            class="flex items-center gap-3 font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-accent"
          >
            <span class="size-2 rounded-full bg-accent"></span> BIENVENIDO A TU ESPACIO
          </p>
          <h1 class="mt-6 font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.96] font-normal">
            CADA PASO<br /><span class="text-accent">CUENTA.</span>
          </h1>
          <p class="mt-6 max-w-md text-sm leading-relaxed text-[#b7b7b0] sm:text-base">
            Tu camino es tuyo. Empezá hoy y construí una rutina que te acerque a tu mejor versión.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="/registro"
              class="inline-flex items-center gap-10 rounded-full bg-accent px-7 py-4 text-xs font-extrabold text-[#101010] transition hover:bg-[#c4ed2e]"
            >
              CREAR MI CUENTA <span aria-hidden="true" class="text-base">↗</span>
            </a>
            <a
              href="/login"
              class="text-sm font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white"
            >
              Ya tengo cuenta
            </a>
          </div>
        </div>
        <Logo class="hidden size-52 lg:inline-block lg:size-72" />
      </div>
      <div
        class="relative mt-12 flex justify-between gap-4 border-t border-white/15 pt-5 font-mono text-[0.6rem] font-semibold tracking-[0.12em] text-[#92938d]"
      >
        <span>FUERZA PARA TU CAMINO</span><span>ATLAS FIT ©</span>
      </div>
    </section>

    <section aria-labelledby="space-heading" class="py-16 sm:py-20">
      <div class="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p class="font-mono text-[0.65rem] font-semibold tracking-[0.14em] text-[#77766f]">
            TU ESPACIO / ATLAS FIT
          </p>
          <h2
            id="space-heading"
            class="mt-4 font-display text-[clamp(2.7rem,5vw,4.5rem)] leading-none font-normal"
          >
            TODO EMPIEZA ACÁ<span class="text-[#a4c91b]">.</span>
          </h2>
        </div>
        <p class="max-w-xs text-sm leading-relaxed text-[#77766f]">
          Un espacio pensado para acompañarte en cada parte del camino.
        </p>
      </div>
      <div class="mt-9 grid gap-4 md:grid-cols-3">
        {#each sections as section}
          <article
            class="flex min-h-[230px] flex-col rounded-2xl border border-[#d9d7d0] bg-[#faf9f6] p-7"
          >
            <div class="flex items-start justify-between">
              <span class="font-mono text-xs text-[#77766f]">{section.number} /</span><span
                class="rounded-full bg-[#e9e7e1] px-3 py-1 font-mono text-[0.6rem] font-semibold tracking-wide text-[#6e6e68]"
              >
                PRÓXIMAMENTE
              </span>
            </div>
            <h3 class="mt-auto pt-10 font-display text-2xl font-normal">{section.title}</h3>
            <p class="mt-3 max-w-sm text-sm leading-relaxed text-[#6e6e68]">
              {section.description}
            </p>
          </article>
        {/each}
      </div>
    </section>

    <section
      class="flex flex-wrap items-center justify-between gap-6 rounded-[24px] bg-accent px-7 py-8 sm:px-10"
    >
      <div>
        <p class="font-mono text-[0.65rem] font-semibold tracking-[0.14em]">TU MOMENTO ES AHORA</p>
        <h2 class="mt-3 font-display text-3xl leading-tight font-normal sm:text-4xl">
          HACÉ QUE CUENTE.
        </h2>
      </div>
      <a
        href="/registro"
        class="inline-flex items-center gap-10 rounded-full bg-[#101010] px-6 py-4 text-xs font-extrabold text-white transition hover:bg-[#343430]"
      >
        EMPEZAR AHORA <span aria-hidden="true">↗</span>
      </a>
    </section>
  </main>

  <footer
    class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pb-8 sm:px-10 lg:px-16"
  >
    <p class="font-mono text-[0.65rem] tracking-[0.08em] text-[#77766f]">
      © ATLAS FIT · HECHO PARA MOVERTE
    </p>
    <a href="/login" class="text-sm font-semibold">Iniciar sesión ↗</a>
  </footer>
</div>
