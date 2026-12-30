# Atlas Fit

Monorepo con Bun workspaces, dos aplicaciones SvelteKit y una API Elysia.

## Requisitos

- Bun 1.5.0 o compatible, disponible en el PATH.

## Desarrollo

```sh
bun install
bun run hooks:install
bun run dev
```

- Web: http://localhost:5173
- Dashboard: http://localhost:5174
- API: http://localhost:3000/health (configurable con `PORT`)

También se puede ejecutar cada servicio con `bun run dev:web`, `bun run dev:dashboard` o `bun run dev:api`. Usar `bun run check` para verificar tipos y `bun run build` para compilar.

## Estructura

- `apps/web`: sitio SvelteKit.
- `apps/dashboard`: dashboard SvelteKit.
- `apps/api`: API Elysia. Cada funcionalidad vive en `src/features/<funcionalidad>` y agrupa sus rutas y lógica; `app.ts` compone las funcionalidades.
- `packages/common`: contratos y utilidades compartidas.
- `packages/ui`: componentes y tema compartidos entre las aplicaciones SvelteKit.
- `packages/db`: conexión libSQL y esquema SQLite con Drizzle ORM.

Las aplicaciones SvelteKit usan `adapter-auto`; para producción hay que elegir el adaptador apropiado para el entorno de despliegue.

## Base de datos

Copiar `.env.example` a `.env` en la raíz y configurar `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN` con las credenciales de Turso. Para desarrollo local se puede usar una URL `file:/ruta/absoluta/atlas-fit.db` y dejar el token vacío. Las variables de entorno existentes tienen prioridad sobre `.env`.

Definir las tablas en `packages/db/src/schema.ts`. Luego ejecutar `bun run db:generate` para generar migraciones y `bun run db:migrate` para aplicarlas a la base configurada. Las migraciones generadas en `packages/db/drizzle` deben versionarse. `bun run db:studio` abre Drizzle Studio. El esquema inicial está vacío: no se crean tablas de dominio por defecto.

Desde la API, importar `createDatabase` de `@atlas-fit/db`; devuelve `db` para las consultas Drizzle y `client`, que permite cerrar la conexión con `client.close()` cuando corresponda. No crear una conexión nueva por cada petición.

## Componentes de interfaz

`packages/ui` contiene el tema Tailwind y los componentes shadcn-svelte compartidos por `web` y `dashboard`. Cada aplicación importa el tema desde `@packages/ui/styles.css`. Por ejemplo, para usar el botón:

```svelte
<script lang="ts">
  import { Button } from '@packages/ui/button'
</script>

<Button>Continuar</Button>
```

Los componentes viven en `packages/ui/src/components/ui` y los colores del tema en `packages/ui/src/styles.css`. Al incorporar componentes nuevos, agregarlos al paquete compartido, declarar allí sus dependencias y exportarlos desde `packages/ui/package.json`. El CLI de shadcn no está configurado para agregarlos directamente al paquete compartido.

## Lint y formato

La configuración compartida de Vite+ está en `vite.config.ts` en la raíz. Ejecutar `bun run lint` para revisar el código o `bun run lint:fix` para aplicar correcciones automáticas; `bun run format` formatea los archivos y `bun run format:check` comprueba el formato sin modificarlos. `bun run check` mantiene la verificación de tipos y Svelte de los workspaces. Oxlint analiza los bloques de script de Svelte; la verificación de plantillas se realiza con `svelte-check`.

## Hook de pre-commit

Después de clonar el repositorio, ejecutar `bun run hooks:install` para activar los hooks versionados en `.githooks`. El pre-commit comprueba el lint, el formato y los tipos del árbol de trabajo completo antes de permitir el commit. La instalación es explícita porque Bun tiene desactivados los scripts de instalación.
