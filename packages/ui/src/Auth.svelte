<script lang="ts">
  import { createForm } from '@tanstack/svelte-form'
  import { z } from 'zod'
  import Input from './components/ui/input/index.svelte'
  import Logo from './Logo.svelte'

  let { mode, area }: { mode: 'login' | 'register'; area: 'Web' | 'Dashboard' } = $props()
  const schemas = {
    name: z.string().trim().min(1, 'Ingresa tu nombre'),
    lastName: z.string().trim().min(1, 'Ingresa tu apellido'),
    email: z.string().trim().email('Ingresa un email válido'),
    password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres')
  }
  const form = createForm(() => ({
    defaultValues: { name: '', lastName: '', email: '', password: '' },
    onSubmit: ({ value }) => {
      console.log(
        `${area} ${mode}`,
        mode === 'login' ? { email: value.email, password: value.password } : value
      )
    }
  }))
  const fields = $derived([
    {
      name: 'name',
      label: 'Nombre',
      placeholder: 'Tu nombre',
      type: 'text',
      autocomplete: 'given-name'
    },
    {
      name: 'lastName',
      label: 'Apellido',
      placeholder: 'Tu apellido',
      type: 'text',
      autocomplete: 'family-name'
    },
    {
      name: 'email',
      label: 'Email',
      placeholder: 'tu@email.com',
      type: 'email',
      autocomplete: 'email'
    },
    {
      name: 'password',
      label: 'Contraseña',
      placeholder: 'Mínimo 8 caracteres',
      type: 'password',
      autocomplete: mode === 'login' ? 'current-password' : 'new-password'
    }
  ] as const)
</script>

<svelte:head>
  <title>{mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'} | Atlas Fit</title>
</svelte:head>

<main class="grid min-h-screen min-[761px]:grid-cols-[44%_56%]">
  <section
    class="flex flex-col justify-between gap-[45px] bg-[#101010] px-7 pt-6 pb-8 text-[#f1efeb] min-[761px]:min-h-screen min-[761px]:gap-0 min-[761px]:px-[8%] min-[761px]:py-[42px]"
  >
    <a href="/" aria-label="Atlas Fit, inicio">
      <Logo class="size-20 min-[761px]:size-24" />
    </a>
    <div class="max-w-[540px]">
      <p class="font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-accent">
        ATLAS FIT / {area.toUpperCase()}
      </p>
      <h1
        class="my-[14px] font-display text-5xl leading-[1.05] font-normal min-[761px]:my-7 min-[761px]:text-[clamp(3.5rem,6vw,6rem)]"
      >
        EL PRIMER PASO<br /><span class="text-accent">ES TUYO.</span>
      </h1>
      <p class="max-w-[320px] text-[0.9rem] leading-[1.7] text-[#aaa9a3]">
        Todo empieza con una decisión. Construyamos tu mejor versión, un día a la vez.
      </p>
    </div>
    <p
      class="hidden justify-between border-t border-[#393937] pt-[22px] font-mono text-[0.65rem] font-semibold tracking-[0.12em] min-[761px]:flex"
    >
      ENTRENÁ CON PROPÓSITO <span class="text-accent">↗</span>
    </p>
  </section>
  <section
    class="flex min-h-[650px] flex-col justify-between px-7 py-[30px] min-[761px]:min-h-0 min-[761px]:px-[clamp(28px,8vw,130px)] min-[761px]:pt-11 min-[761px]:pb-8"
  >
    <div
      class="flex justify-between gap-5 font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-[#85847e]"
    >
      <span>BIENVENIDO A ATLAS FIT</span><span>01 / 02</span>
    </div>
    <div class="mx-auto my-[55px] w-full max-w-[440px] min-[761px]:my-[70px]">
      <p class="font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-[#77766f]">
        {mode === 'login' ? 'QUÉ BUENO VERTE DE NUEVO' : 'EMPEZÁ HOY'}
      </p>
      <h2
        class="mt-[18px] mb-[10px] font-display text-[clamp(2.7rem,4vw,4rem)] leading-[1.05] font-normal"
      >
        {mode === 'login' ? 'INICIAR SESIÓN' : 'CREÁ TU CUENTA'}
      </h2>
      <p class="mb-[34px] text-[0.9rem] text-[#77766f]">
        {mode === 'login'
          ? 'Ingresá tus datos para continuar.'
          : 'Completá tus datos y empezá a moverte.'}
      </p>
      <form
        class="grid gap-[18px]"
        novalidate
        onsubmit={(event) => {
          event.preventDefault()
          form.handleSubmit()
        }}
      >
        {#each fields as item}
          {#if mode === 'register' || (item.name !== 'name' && item.name !== 'lastName')}
            <form.Field
              name={item.name}
              validators={{
                onBlur: ({ value }) =>
                  schemas[item.name].safeParse(value).error?.issues[0]?.message,
                onSubmit: ({ value }) =>
                  schemas[item.name].safeParse(value).error?.issues[0]?.message
              }}
            >
              {#snippet children(field)}
                <div>
                  <label class="mb-2 block text-xs font-bold" for={item.name}>{item.label}</label>
                  <Input
                    id={item.name}
                    name={field.name}
                    type={item.type}
                    autocomplete={item.autocomplete}
                    placeholder={item.placeholder}
                    value={field.state.value}
                    onblur={field.handleBlur}
                    oninput={(event) => field.handleChange(event.currentTarget.value)}
                    aria-invalid={field.state.meta.errors.length > 0}
                    aria-describedby={
                      field.state.meta.errors.length ? `${item.name}-error` : undefined
                    }
                  />
                  {#if field.state.meta.errors.length}
                    <p class="mt-1.5 text-xs text-[#b33330]" id="{item.name}-error">
                      {field.state.meta.errors[0]}
                    </p>
                  {/if}
                </div>
              {/snippet}
            </form.Field>
          {/if}
        {/each}
        <button
          class="mt-2 flex cursor-pointer justify-between rounded-full border-0 bg-accent px-[22px] py-[17px] text-xs font-extrabold hover:bg-[#c4ed2e]"
          type="submit"
        >
          {mode === 'login' ? 'INICIAR SESIÓN' : 'CREAR CUENTA'} <span>↗</span>
        </button>
      </form>
      <p class="mt-7 text-[0.8rem] text-[#77766f]">
        {mode === 'login' ? '¿Todavía no tenés cuenta?' : '¿Ya tenés una cuenta?'}
        <a
          class="ml-[5px] font-bold text-[#101010]"
          href={mode === 'login' ? '/registro' : '/login'}
        >
          {mode === 'login' ? 'Registrate' : 'Iniciá sesión'} ↗
        </a>
      </p>
    </div>
    <p
      class="flex justify-between gap-5 font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-[#85847e]"
    >
      © ATLAS FIT <span>HECHO PARA MOVERTE.</span>
    </p>
  </section>
</main>
