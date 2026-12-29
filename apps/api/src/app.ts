import { Elysia } from 'elysia';
import { health } from './features/health';

export const app = new Elysia().use(health);
