import { z } from 'zod';

// Refresh token schema
export const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(1, 'Refresh token é obrigatório')
  })
});

// Logout all schema
export const logoutAllSchema = z.object({
  body: z.object({
    userId: z.string().min(1, 'User ID é obrigatório')
  })
});

export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
export type LogoutAllInput = z.infer<typeof logoutAllSchema>;
