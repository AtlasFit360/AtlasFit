# Atlas Fit

Monorepo con Bun workspaces, dos aplicaciones SvelteKit y una API Elysia.

## Requisitos

- Bun 1.5.0 o compatible, disponible en el PATH.

## Desarrollo

```sh
bun install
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
- `packages/db`: conexión libSQL y esquema SQLite con Drizzle ORM.

Las aplicaciones SvelteKit usan `adapter-auto`; para producción hay que elegir el adaptador apropiado para el entorno de despliegue.

## Base de datos

Copiar `.env.example` a `.env` en la raíz y configurar `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN` con las credenciales de Turso. Para desarrollo local se puede usar una URL `file:/ruta/absoluta/atlas-fit.db` y dejar el token vacío. Las variables de entorno existentes tienen prioridad sobre `.env`.

Definir las tablas en `packages/db/src/schema.ts`. Luego ejecutar `bun run db:generate` para generar migraciones y `bun run db:migrate` para aplicarlas a la base configurada. Las migraciones generadas en `packages/db/drizzle` deben versionarse. `bun run db:studio` abre Drizzle Studio. El esquema inicial está vacío: no se crean tablas de dominio por defecto.

Desde la API, importar `createDatabase` de `@atlas-fit/db`; devuelve `db` para las consultas Drizzle y `client`, que permite cerrar la conexión con `client.close()` cuando corresponda. No crear una conexión nueva por cada petición.
