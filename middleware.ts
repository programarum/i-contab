import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth";

/** Rutas públicas que no requieren autenticación */
const publicRoutes = ["/login", "/register", "/api/auth/login", "/api/auth/register"];

/** Rutas de API que no requieren autenticación */
const publicApiRoutes = ["/api/auth/login", "/api/auth/register"];

/**
 * Middleware de autenticación para Next.js
 * Protege rutas privadas y redirige usuarios no autenticados
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Permitir rutas públicas
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Permitir archivos estáticos
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Obtener token de la cookie
  const token = request.cookies.get("icontab-auth-token")?.value;

  // Si no hay token, redirigir a login
  if (!token) {
    // Para rutas de API, retornar 401
    if (pathname.startsWith("/api")) {
      return NextResponse.json(
        { success: false, error: { message: "No autenticado" } },
        { status: 401 }
      );
    }

    // Para rutas de páginas, redirigir a login
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Verificar token
  const payload = await verifyToken(token);

  if (!payload) {
    // Token inválido o expirado
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("icontab-auth-token");
    return response;
  }

  // Agregar headers con información del usuario para las API routes
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-id", String(payload.sub));
  requestHeaders.set("x-user-email", payload.email);
  requestHeaders.set("x-user-role", payload.role);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

/**
 * Configuración del middleware
 * Excluye archivos estáticos y rutas internas de Next.js
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};
