import schema from '../db_schema.json';

export type TableColumn = {
  name: string;
  type_code: number;
  type_name: string;
  column_size: number;
  nullable: boolean;
  ordinal_position: number;
};

export type TableSchema = {
  table: string;
  columns: TableColumn[];
};

export const tableSchemas: TableSchema[] = schema as TableSchema[];

export const tableMap = new Map(
  tableSchemas.map((table) => [table.table.replace(/\s+/g, '_'), table]),
);

export function findTableSchema(tableName: string) {
  return tableMap.get(tableName) ?? null;
}

export function getTableNames() {
  return Array.from(tableMap.keys());
}
