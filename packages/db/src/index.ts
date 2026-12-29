import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { databaseCredentials } from './env';
import * as schema from './schema';

// Crear la conexión bajo demanda evita exigir credenciales al importar el paquete.
export function createDatabase() {
  const client = createClient(databaseCredentials());
  return { db: drizzle(client, { schema }), client };
}

export * from './schema';
