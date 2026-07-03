/**
 * Tipos globales para la aplicación ICONTAB
 */

/** Usuario autenticado */
export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

/** Roles de usuario disponibles */
export type UserRole = "admin" | "user";

/** Payload del token JWT */
export interface JWTPayload {
  sub: number;
  email: string;
  name: string;
  role: UserRole;
  iat: number;
  exp: number;
}

/** Respuesta de autenticación */
export interface AuthResponse {
  user: User;
  token: string;
}

/** Credenciales de login */
export interface LoginCredentials {
  email: string;
  password: string;
}

/** Datos de registro */
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

/** Respuesta de error de la API */
export interface ApiError {
  message: string;
  code?: string;
}

/** Respuesta genérica de la API */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
}
