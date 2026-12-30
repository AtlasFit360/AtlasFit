<script lang="ts">
  import Logo from '@packages/ui/logo'

  const principles = [
    {
      number: '01',
      title: 'EMPEZÁ DONDE ESTÉS',
      text: 'Cada recorrido es distinto. Lo importante es dar el primer paso y hacerlo a tu ritmo.'
    },
    {
      number: '02',
      title: 'CONSTRUÍ EL HÁBITO',
      text: 'Los grandes cambios se forman con pequeñas decisiones que repetís todos los días.'
    },
    {
      number: '03',
      title: 'SEGUÍ AVANZANDO',
      text: 'Celebrá cada paso, aprendé del proceso y descubrí todo lo que sos capaz de lograr.'
    }
  ]
</script>

<svelte:head>
  <title>Atlas Fit — Tu mejor versión empieza hoy</title>
  <meta
    name="description"
    content="En Atlas Fit creemos que cada paso cuenta. Empezá a moverte y construí tu mejor versión."
  />
</svelte:head>

<div class="bg-[#f1efeb] text-[#101010]">
  <header
    class="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:px-10 lg:px-16"
  >
    <a href="/" class="flex items-center gap-3" aria-label="Atlas Fit, inicio">
      <Logo class="size-14 sm:size-16" />
      <span class="font-display text-xl tracking-wide">ATLAS FIT</span>
    </a>
    <nav
      aria-label="Navegación principal"
      class="hidden items-center gap-9 text-sm font-medium md:flex"
    >
      <a class="transition hover:text-[#77766f]" href="#filosofia">Nuestra filosofía</a>
      <a class="transition hover:text-[#77766f]" href="#empeza">Empezá hoy</a>
    </nav>
    <div class="flex items-center gap-3 sm:gap-5">
      <a href="/login" class="text-xs font-bold sm:text-sm">Ingresar</a>
      <a
        href="/registro"
        class="rounded-full bg-[#101010] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#343430] sm:px-6"
      >
        CREAR CUENTA <span aria-hidden="true">↗</span>
      </a>
    </div>
  </header>

  <main>
    <section class="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10">
      <div
        class="relative overflow-hidden rounded-[28px] bg-[#101010] px-7 pt-12 pb-10 text-[#f1efeb] sm:px-12 sm:pt-16 lg:px-20 lg:pt-20"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-32 -right-36 size-[600px] rounded-full border border-white/10"
        ></div>
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-20 -right-24 size-[500px] rounded-full border border-white/5"
        ></div>
        <div class="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-4">
          <div>
            <p
              class="flex items-center gap-3 font-mono text-[0.65rem] font-semibold tracking-[0.16em] text-accent"
            >
              <span class="size-2 rounded-full bg-accent"></span> TU CAMINO EMPIEZA ACÁ
            </p>
            <h1
              class="mt-7 max-w-[800px] font-display text-[clamp(4rem,10vw,9rem)] leading-[0.94] font-normal tracking-[-0.025em]"
            >
              TU MEJOR<br /><span class="text-accent">VERSIÓN</span><br />TE ESPERA.
            </h1>
            <p class="mt-7 max-w-md text-sm leading-relaxed text-[#b7b7b0] sm:text-base">
              No importa dónde empieces. Lo que importa es la decisión de avanzar. Movete con
              propósito, a tu manera.
            </p>
            <div class="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="/registro"
                class="inline-flex items-center gap-10 rounded-full bg-accent px-7 py-4 text-xs font-extrabold text-[#101010] transition hover:bg-[#c4ed2e]"
              >
                EMPEZAR AHORA <span aria-hidden="true" class="text-base">↗</span>
              </a>
              <a
                href="#filosofia"
                class="text-sm font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white"
              >
                Conocé Atlas Fit
              </a>
            </div>
          </div>
          <div class="relative flex justify-center lg:justify-end">
            <div
              aria-hidden="true"
              class="absolute inset-0 m-auto size-[75%] rounded-full bg-accent/10 blur-[80px]"
            ></div>
            <Logo class="relative w-[min(76vw,430px)] aspect-square" />
          </div>
        </div>
        <div
          class="relative mt-14 flex items-center justify-between gap-4 border-t border-white/15 pt-5 font-mono text-[0.6rem] font-semibold tracking-[0.12em] text-[#92938d] sm:mt-20"
        >
          <span>FUERZA PARA TU CAMINO</span><span>ATLAS FIT ©</span><span class="hidden sm:block">
            SEGUÍ BAJANDO ↓
          </span>
        </div>
      </div>
    </section>

    <section id="filosofia" class="mx-auto max-w-[1440px] px-6 py-24 sm:px-12 lg:px-20 lg:py-36">
      <div class="grid gap-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <p class="font-mono text-xs font-semibold tracking-[0.14em] text-[#77766f]">
            01 / NUESTRA FILOSOFÍA
          </p>
          <h2
            class="mt-6 max-w-xl font-display text-[clamp(3.2rem,6vw,6rem)] leading-[1.02] font-normal"
          >
            EL PROGRESO<br />ES PERSONAL<span class="text-[#a4c91b]">.</span>
          </h2>
        </div>
        <div class="flex flex-col justify-end">
          <p class="max-w-lg text-lg leading-relaxed text-[#555650] sm:text-xl">
            No se trata de ser perfecto. Se trata de aparecer, moverte y encontrar fuerza en cada
            paso del camino.
          </p>
          <p class="mt-6 max-w-lg text-sm leading-relaxed text-[#77766f]">
            En Atlas Fit creemos en el movimiento como una forma de construir bienestar, confianza y
            una vida más fuerte.
          </p>
        </div>
      </div>
      <div class="mt-16 grid gap-4 md:grid-cols-3 lg:mt-24">
        {#each principles as principle}
          <article
            class="flex min-h-[250px] flex-col rounded-2xl border border-[#d9d7d0] p-7 sm:p-8"
          >
            <span class="font-mono text-xs text-[#77766f]">{principle.number} /</span>
            <h3 class="mt-auto pt-12 font-display text-2xl font-normal">{principle.title}</h3>
            <p class="mt-3 max-w-sm text-sm leading-relaxed text-[#6e6e68]">{principle.text}</p>
          </article>
        {/each}
      </div>
    </section>

    <section
      id="empeza"
      class="mx-3 mb-3 overflow-hidden rounded-[28px] bg-accent px-7 py-16 sm:mx-6 sm:px-12 lg:mx-10 lg:px-20 lg:py-24"
    >
      <div
        class="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end"
      >
        <div>
          <p class="font-mono text-xs font-semibold tracking-[0.14em]">02 / TU MOMENTO ES AHORA</p>
          <h2 class="mt-6 font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.95] font-normal">
            HACÉ QUE<br />CUENTE.
          </h2>
        </div>
        <div class="max-w-xs">
          <p class="text-sm leading-relaxed">
            Tu próximo capítulo empieza con una decisión. ¿Listo para dar el primer paso?
          </p>
          <a
            href="/registro"
            class="mt-6 inline-flex items-center gap-12 rounded-full bg-[#101010] px-7 py-4 text-xs font-extrabold text-white transition hover:bg-[#343430]"
          >
            CREAR MI CUENTA <span aria-hidden="true" class="text-base">↗</span>
          </a>
        </div>
      </div>
    </section>
  </main>

  <footer
    class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-6 py-8 sm:px-12 lg:px-20"
  >
    <a href="/" class="flex items-center gap-3 font-display text-lg">
      <Logo class="size-12" /> ATLAS FIT
    </a>
    <p class="font-mono text-[0.65rem] tracking-[0.08em] text-[#77766f]">
      © ATLAS FIT · HECHO PARA MOVERTE
    </p>
    <a href="/login" class="text-sm font-semibold">Iniciar sesión ↗</a>
  </footer>
</div>
