import { notFound } from "next/navigation";
import Link from "next/link";
import { getTableRows, getTableSchema } from "@/lib/db";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: {
    tableName: string;
  };
}

/**
 * Página de detalle de tabla
 * Muestra los datos de una tabla específica de la base de datos
 */
export default async function TablePage({ params }: PageProps) {
  const schema = getTableSchema(params.tableName);

  if (!schema) {
    notFound();
  }

  const rows = getTableRows(params.tableName, 100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{schema.table}</h1>
          <p className="text-muted-foreground">
            Vista de datos de {schema.table}
          </p>
        </div>
        <Link href="/tables">
          <Button variant="outline">Volver a tablas</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos</CardTitle>
          <CardDescription>
            Mostrando {rows.length} filas de la tabla {schema.table}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  {schema.columns.map((column) => (
                    <th
                      key={column.name}
                      className="px-4 py-3 text-left font-medium text-muted-foreground"
                    >
                      {column.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index} className="border-b hover:bg-muted/50">
                    {schema.columns.map((column) => (
                      <td key={column.name} className="px-4 py-3">
                        {String(row[column.name] ?? "—")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
