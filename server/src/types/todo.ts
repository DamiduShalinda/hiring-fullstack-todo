import { z } from 'zod';

export const todoCreateSchema = z.object({
  title: z.string().min(1).max(160),
  description: z.string().max(2000).optional()
});

export const todoUpdateSchema = todoCreateSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'At least one field must be provided' }
);

export const paginationSchema = z.object({
  limit: z
    .string()
    .optional()
    .transform((value) => {
      const parsed = Number(value ?? 20);
      if (!Number.isFinite(parsed)) return 20;
      return Math.min(Math.max(parsed, 1), 100);
    }),
  cursor: z.string().optional(),
  done: z
    .string()
    .optional()
    .transform((value) => {
      if (value === undefined) return undefined;
      return value === 'true';
    }),
  search: z.string().optional()
});

export type TodoCreateInput = z.infer<typeof todoCreateSchema>;
export type TodoUpdateInput = z.infer<typeof todoUpdateSchema>;
