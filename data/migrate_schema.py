import json
import os
import sqlite3

with open('accdb_schema.json', 'r', encoding='utf-8') as f:
    schema = json.load(f)

sqlite_types = {
    'COUNTER': 'INTEGER',
    'BIT': 'INTEGER',
    'VARCHAR': 'TEXT',
    'DOUBLE': 'REAL',
    'INTEGER': 'INTEGER',
    'DATETIME': 'TEXT',
    'LONGBINARY': 'BLOB',
}

if not os.path.exists('data'):
    os.makedirs('data')

conn = sqlite3.connect('data/icontab.db')
cur = conn.cursor()
for table in schema:
    table_name = table['table'].replace(' ', '_')
    cols = []
    for col in table['columns']:
        tname = col['type_name']
        sqlite_type = sqlite_types.get(tname, 'TEXT')
        nullable = '' if not col['nullable'] else ''
        if col['ordinal_position'] == 1 and tname == 'COUNTER':
            cols.append(f"{col['name']} {sqlite_type} PRIMARY KEY AUTOINCREMENT")
        else:
            cols.append(f"{col['name']} {sqlite_type}")
    ddl = f"CREATE TABLE IF NOT EXISTS {table_name} ({', '.join(cols)});"
    print(ddl)
    cur.execute(ddl)
conn.commit()
conn.close()
print('SQLite schema created in data/icontab.db')
