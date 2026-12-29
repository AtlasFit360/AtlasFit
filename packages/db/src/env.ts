import { config } from 'dotenv';
import { fileURLToPath } from 'node:url';

// Cargar siempre el mismo archivo, independientemente del workspace desde el que se ejecute.
config({ path: fileURLToPath(new URL('../../../.env', import.meta.url)), quiet: true });

export function databaseCredentials() {
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) throw new Error('Falta TURSO_DATABASE_URL. Configurala en el archivo .env de la raíz.');
  return { url, authToken: process.env.TURSO_AUTH_TOKEN || undefined };
}
