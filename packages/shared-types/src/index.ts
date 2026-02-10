import { z } from 'zod';

// User validation schema
export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(2),
  createdAt: z.date(),
});

// Infer TypeScript type from Zod schema
export type User = z.infer<typeof UserSchema>;

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Export other shared types
export type UserCreateInput = Omit<User, 'id' | 'createdAt'>;