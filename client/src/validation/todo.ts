import { z } from 'zod';

export const todoSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(160, 'Title is too long'),
  description: z
    .string()
    .trim()
    .max(2000, 'Description should be 2000 characters or fewer')
    .optional()
    .or(z.literal('').transform(() => undefined))
});

export type TodoFormData = z.infer<typeof todoSchema>;
