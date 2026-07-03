import { NextResponse } from "next/server";
import Database from "better-sqlite3";
import path from "path";
import { hashPassword } from "@/lib/auth";
import { registerSchema } from "@/lib/validations/auth";

/** Ruta de la base de datos */
const dbPath = path.resolve(process.cwd(), "data", "icontab.db");

/**
 * POST /api/auth/register
 * Registra un nuevo usuario en el sistema
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validar datos de entrada
    const result = registerSchema.safeParse(body);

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

    const { name, email, password } = result.data;

    // Verificar si el email ya existe
    const db = new Database(dbPath);
    const existingUser = db
      .prepare("SELECT id FROM users WHERE email = ?")
      .get(email);

    if (existingUser) {
      db.close();
      return NextResponse.json(
        {
          success: false,
          error: { message: "El email ya está registrado" },
        },
        { status: 409 }
      );
    }

    // Hashear contraseña
    const hashedPassword = await hashPassword(password);

    // Insertar nuevo usuario
    const insertResult = db
      .prepare(
        "INSERT INTO users (name, email, password, role, created_at) VALUES (?, ?, ?, ?, datetime('now'))"
      )
      .run(name, email, hashedPassword, "user");

    db.close();

    return NextResponse.json(
      {
        success: true,
        data: {
          id: insertResult.lastInsertRowid,
          message: "Usuario registrado exitosamente",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error en registro:", error);
    return NextResponse.json(
      {
        success: false,
        error: { message: "Error interno del servidor" },
      },
      { status: 500 }
    );
  }
}
