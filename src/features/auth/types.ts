export type Admin = { _id: string; name: string; email: string }

export type LoginRequest = { email: string; password: string }

export type LoginResponse = { accessToken: string; admin: Admin }

export type ChangePasswordRequest = { currentPassword: string; newPassword: string }
