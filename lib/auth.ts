import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { JWTPayload, User, UserRole } from "@/types";

/** Secret key para JWT - En producción debe estar en variables de entorno */
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "icontab-secret-key-change-in-production"
);

/** Duración del token: 24 horas */
const TOKEN_DURATION = "24h";

/** Nombre de la cookie de autenticación */
const AUTH_COOKIE = "icontab-auth-token";

/**
 * Genera un token JWT para el usuario
 * @param user - Datos del usuario para incluir en el token
 * @returns Token JWT firmado
 */
export async function generateToken(user: {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}): Promise<string> {
  const token = await new SignJWT({
    sub: String(user.id),
    email: user.email,
    name: user.name,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(TOKEN_DURATION)
    .sign(JWT_SECRET);

  return token;
}

/**
 * Verifica y decodifica un token JWT
 * @param token - Token JWT a verificar
 * @returns Payload decodificado o null si es inválido
 */
export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

/**
 * Obtiene el usuario actual desde la cookie de autenticación
 * @returns Usuario autenticado o null
 */
export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const payload = await verifyToken(token);

  if (!payload) {
    return null;
  }

  return {
    id: payload.sub,
    email: payload.email,
    name: payload.name,
    role: payload.role,
  };
}

/**
 * Establece la cookie de autenticación
 * @param token - Token JWT a almacenar
 */
export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24 horas
    path: "/",
  });
}

/**
 * Elimina la cookie de autenticación
 */
export async function removeAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
}

/**
 * Verifica si el usuario tiene un rol específico
 * @param user - Usuario a verificar
 * @param requiredRole - Rol requerido
 * @returns true si el usuario tiene el rol requerido
 */
export function hasRole(user: User, requiredRole: UserRole): boolean {
  if (requiredRole === "admin") {
    return user.role === "admin";
  }
  return true; // Todos los usuarios autenticados tienen rol "user"
}

/**
 * Hash de contraseña usando Web Crypto API
 * @param password - Contraseña a hashear
 * @returns Hash de la contraseña
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Verifica una contraseña contra su hash
 * @param password - Contraseña a verificar
 * @param hash - Hash almacenado
 * @returns true si la contraseña coincide
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  const passwordHash = await hashPassword(password);
  return passwordHash === hash;
}
