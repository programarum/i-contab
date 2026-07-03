import Link from "next/link";
import { getTableCount, getTables } from "@/lib/db";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database, Table } from "lucide-react";

/**
 * Página de exploración de tablas
 * Muestra un listado de todas las tablas disponibles en la base de datos
 */
export default async function TablesPage() {
  const tables = getTables();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tablas</h1>
        <p className="text-muted-foreground">
          Explora los datos migrados desde Access a SQLite
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Tablas Disponibles
            </CardTitle>
            <CardDescription>
              Navega por las tablas de la base de datos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tables.map((table) => (
                <div
                  key={table.table}
                  className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <Table className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{table.table}</p>
                      <p className="text-sm text-muted-foreground">
                        {table.columns} columnas
                      </p>
                    </div>
                  </div>
                  <Link href={`/tables/${table.table.replace(/\s+/g, "_")}`}>
                    <Button variant="ghost" size="sm">
                      Ver
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resumen</CardTitle>
            <CardDescription>
              Cantidad de filas en cada tabla
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tables.map((table) => (
                <div
                  key={table.table}
                  className="flex items-center justify-between rounded-lg border px-4 py-3"
                >
                  <span className="font-medium">{table.table}</span>
                  <span className="text-sm text-muted-foreground">
                    {getTableCount(table.table.replace(/\s+/g, "_"))} filas
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
