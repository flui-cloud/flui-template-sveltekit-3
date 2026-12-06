import { json } from '@sveltejs/kit';
import { openApiSpec } from '#lib/openapi.ts';

export const GET = (): Response => {
  return json(openApiSpec);
};
