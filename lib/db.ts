import Database from "better-sqlite3";
import path from "path";
import { tableSchemas, findTableSchema } from "./schema";

/** Ruta de la base de datos */
const dbPath = path.resolve(process.cwd(), "data", "icontab.db");

/** Instancia de la base de datos */
const db = new Database(dbPath, { readonly: false });

/** Tipo para filas de tabla */
type TableRow = Record<string, unknown>;

/** Tipo para resumen de tabla */
type TableSummary = {
  table: string;
  columns: number;
};

/**
 * Obtiene la lista de clientes
 * @returns Array de clientes limitado a 100 registros
 */
export function getClientes(): TableRow[] {
  const stmt = db.prepare(
    "SELECT * FROM clientes ORDER BY id_cliente LIMIT 100"
  );
  return stmt.all() as TableRow[];
}

/**
 * Obtiene el listado de tablas disponibles
 * @returns Array con resumen de cada tabla
 */
export function getTables(): TableSummary[] {
  return tableSchemas.map((table) => ({
    table: table.table,
    columns: table.columns.length,
  }));
}

/**
 * Obtiene el esquema de una tabla específica
 * @param tableName - Nombre de la tabla
 * @returns Esquema de la tabla o null si no existe
 */
export function getTableSchema(tableName: string) {
  return findTableSchema(tableName);
}

/**
 * Obtiene las filas de una tabla
 * @param tableName - Nombre de la tabla
 * @param limit - Límite de filas a retornar (default: 100)
 * @returns Array de filas de la tabla
 */
export function getTableRows(tableName: string, limit = 100): TableRow[] {
  const stmt = db.prepare(`SELECT * FROM ${tableName} LIMIT ${limit}`);
  return stmt.all() as TableRow[];
}

/**
 * Obtiene el conteo de filas de una tabla
 * @param tableName - Nombre de la tabla
 * @returns Número de filas en la tabla
 */
export function getTableCount(tableName: string): number {
  const stmt = db.prepare(`SELECT COUNT(*) AS count FROM ${tableName}`);
  const result = stmt.get() as { count: number } | undefined;
  return result?.count ?? 0;
}
