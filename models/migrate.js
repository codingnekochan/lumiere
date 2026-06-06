const { Client } = require("pg");
const connectionString = process.env.CONNECTION_STRING;

const createTables = `
CREATE TABLE IF NOT EXISTS categories (
 id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
 name VARCHAR(255) UNIQUE NOT NULL,
 description TEXT,
 icon TEXT NOT NULL,
 color TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
 id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
 name VARCHAR(255) NOT NULL,
 category_id INTEGER DEFAULT 1 REFERENCES categories(id) ON DELETE SET DEFAULT,
 brand TEXT NOT NULL,
 price INTEGER NOT NULL,
 quantity INTEGER NOT NULL,
 size TEXT NOT NULL,
 expiry_date DATE NOT NULL,
 country_of_origin TEXT
);

INSERT INTO categories(name,description,icon,color)
VALUES ('Others','Uncategorized products','🪞','#fdf3e3')
ON CONFLICT (name) DO NOTHING;
`;

async function main() {
  console.log("creating db tables");
  const client = new Client({ connectionString });
  await client.connect();
  await client.query(createTables);
  await client.end();
  console.log('done');
}
main()