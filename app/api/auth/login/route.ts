import { NextResponse } from "next/server";
import Database from "better-sqlite3";
import path from "path";
import {
  generateToken,
  setAuthCookie,
  verifyPassword,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validations/auth";

/** Ruta de la base de datos */
const dbPath = path.resolve(process.cwd(), "data", "icontab.db");

/**
 * POST /api/auth/login
 * Autentica un usuario y retorna un token JWT
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validar datos de entrada
    const result = loginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            message: "Datos de entrada inválidos",
            details: result.error.issues,
          },
        },
        { status: 400 }
      );
    }

    const { email, password } = result.data;

    // Buscar usuario en la base de datos
    const db = new Database(dbPath, { readonly: true });
    const user = db
      .prepare("SELECT * FROM users WHERE email = ?")
      .get(email) as Record<string, unknown> | undefined;
    db.close();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: { message: "Credenciales inválidas" },
        },
        { status: 401 }
      );
    }

    // Verificar contraseña
    const isValidPassword = await verifyPassword(
      password,
      user.password as string
    );

    if (!isValidPassword) {
      return NextResponse.json(
        {
          success: false,
          error: { message: "Credenciales inválidas" },
        },
        { status: 401 }
      );
    }

    // Generar token JWT
    const token = await generateToken({
      id: user.id as number,
      email: user.email as string,
      name: user.name as string,
      role: (user.role as string) === "admin" ? "admin" : "user",
    });

    // Establecer cookie de autenticación
    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Error en login:", error);
    return NextResponse.json(
      {
        success: false,
        error: { message: "Error interno del servidor" },
      },
      { status: 500 }
    );
  }
}
