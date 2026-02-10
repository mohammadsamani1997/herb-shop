import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().min(7).max(20),
  message: z.string().min(5).max(1000),
});

export const productSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().max(160).optional().or(z.literal("")),
  description: z.string().min(10).max(2000),
  price: z.coerce.number().int().min(1),
  stock: z.coerce.number().int().min(0),
  categoryId: z.string().min(1),
  sizes: z.string().min(1),
});

export const replySchema = z.object({
  id: z.string().min(1),
  reply: z.string().min(2).max(1000),
});
