# Guía para agentes — Atlas Fit

## Proyecto

Monorepo TypeScript administrado con Bun workspaces. Usar Bun (la versión declarada está en `package.json`) y conservar `bun.lock` actualizado al modificar dependencias. El código de cada workspace vive en `apps/*` o `packages/*`. Instalar siempre las dependencias externas con versiones exactas, sin rangos como `^`, `~` o `latest`; `bunfig.toml` configura `install.exact = true`. Mantener las dependencias internas con `workspace:*`.

```
apps/
  web/        Sitio SvelteKit (puerto 5173)
  dashboard/  Panel SvelteKit (puerto 5174)
  api/        API Bun + Elysia (puerto 3000 por defecto)
packages/
  common/     Tipos y utilidades compartidas
  db/         Cliente libSQL/Turso, esquema y migraciones Drizzle
  ui/         Componentes, estilos y tema compartidos para Svelte
```

## Comandos desde la raíz

- `bun install`: instalar dependencias; `bun install --frozen-lockfile` comprueba el lockfile.
- `bun run dev`: iniciar las tres aplicaciones; usar `dev:web`, `dev:dashboard` o `dev:api` para iniciar una sola.
- `bun run lint`: ejecutar el linter de Vite+; `bun run lint:fix` aplica correcciones automáticas.
- `bun run format:check`: comprobar formato sin modificar archivos; `bun run format` lo aplica.
- `bun run check`: verificar tipos y diagnósticos Svelte de los workspaces.
- `bun run build`: compilar los workspaces que tienen script de build.
- `bun run hooks:install`: activar los hooks versionados de Git en este clon.

Elegir las verificaciones según el alcance del cambio. El pre-commit ejecuta lint, format:check y check sobre el árbol de trabajo completo; requiere Bun en el PATH. La configuración de lint y formato está en el `vite.config.ts` de la raíz. Oxlint revisa los bloques de script de Svelte; `svelte-check` también revisa las plantillas.

`bunfig.toml` contiene `install.ignoreScripts = true`: Bun omite los scripts de instalación, incluso los de dependencias confiables. No desactivar esta configuración ni depender de un `postinstall` para preparar el proyecto. El hook se activa explícitamente con `hooks:install`.

## Convenciones de implementación

- API: organizar cada funcionalidad por vertical en `apps/api/src/features/<funcionalidad>`, agrupando rutas y lógica relacionada; componerla en `apps/api/src/app.ts`. El punto de entrada `src/index.ts` inicia el servidor. `GET /health` es el ejemplo existente.
- SvelteKit: las rutas viven en `src/routes` de cada aplicación. Ambas usan `adapter-auto`; seleccionar un adaptador de producción cuando se conozca el entorno de despliegue.
- Estilos: usar Tailwind CSS para maquetar y estilizar las interfaces, aprovechando los tokens del tema compartido en `packages/ui/src/styles.css`.
- UI: reutilizar los componentes de `packages/ui/src/components/ui` y sus exports `@packages/ui/*`. El tema global está en `packages/ui/src/styles.css` y se importa en los layouts mediante `@packages/ui/styles.css`. Mantener la paleta cálida, negro, acento lima y tipografía condensada existentes. Al agregar un componente compartido, declarar sus dependencias y exportarlo en `packages/ui/package.json`. El CLI de shadcn no está configurado para escribir directamente en este paquete.
- Código compartido: colocar contratos o utilidades independientes del dominio visual en `packages/common`, evitando duplicación entre workspaces.
- Variables de entorno: usar `.env.example` como referencia; no versionar credenciales ni archivos `.env`.

## Base de datos

`packages/db` usa Drizzle ORM y `@libsql/client` para Turso o un archivo SQLite local. `createDatabase()` devuelve `{ db, client }`; reutilizar la conexión y cerrar el cliente cuando corresponda, sin crear una conexión por petición. La configuración lee `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN` desde el entorno o el `.env` de la raíz.

Definir tablas en `packages/db/src/schema.ts`. `bun run db:generate` genera migraciones en `packages/db/drizzle`, que deben versionarse; `bun run db:migrate` las aplica a la base configurada. Verificar la base de destino antes de aplicar migraciones y usar una base local para pruebas. No asumir que hay credenciales o una base Turso remota disponible.

## Estado y archivos generados

Revisar `git status` antes de modificar archivos y preservar cambios existentes, incluidos los ya preparados para commit. No editar ni versionar `node_modules`, `.svelte-kit`, `dist` o `build`. Las migraciones de Drizzle sí forman parte del código fuente. No crear commits ni enviar cambios a remotos salvo que se solicite.
