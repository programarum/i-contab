import { NextResponse } from "next/server";
import { removeAuthCookie } from "@/lib/auth";

/**
 * GET /api/auth/logout
 * Cierra la sesión del usuario eliminando la cookie de autenticación
 */
export async function GET() {
  try {
    await removeAuthCookie();

    return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"));
  } catch (error) {
    console.error("Error en logout:", error);
    return NextResponse.json(
      {
        success: false,
        error: { message: "Error al cerrar sesión" },
      },
      { status: 500 }
    );
  }
}
