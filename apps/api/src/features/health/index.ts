import { Elysia } from 'elysia';
import type { HealthResponse } from '@atlas-fit/common';

export const health = new Elysia({ name: 'health' }).get('/health', (): HealthResponse => ({
  status: 'ok'
}));
