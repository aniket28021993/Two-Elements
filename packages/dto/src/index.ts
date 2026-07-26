import { z } from 'zod';

export const productSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  category: z.string(),
  price: z.number().int().nonnegative(),
  imageUrl: z.string(),
  description: z.string(),
});
export type ProductDto = z.infer<typeof productSchema>;

export const loginRequestSchema = z.object({email: z.string().email(), password: z.string().min(8)});
export type LoginRequestDto = z.infer<typeof loginRequestSchema>;
export type LoginResponseDto = {token: string; user: {email: string; name: string}};

export const checkoutRequestSchema = z.object({
  email: z.string().email(),
  items: z.array(z.object({productId: z.string(), quantity: z.number().int().positive().max(20)})).min(1),
});
export type CheckoutRequestDto = z.infer<typeof checkoutRequestSchema>;
export type CheckoutResponseDto = {orderId: string; subtotal: number; shipping: number; total: number; status: 'pending_payment'};
export type HealthDto = {ok: true; service: string; timestamp: string};
