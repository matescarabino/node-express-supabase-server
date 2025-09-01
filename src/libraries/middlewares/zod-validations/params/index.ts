import zod from 'zod';

export const id = zod.object({
  id: zod.coerce.number().int().positive(),
});
