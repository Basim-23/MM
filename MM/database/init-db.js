const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// URL encode the password to handle special characters in the connection string
const password = encodeURIComponent('[Kjk-87xucE,-?3s]');
const connectionString = `postgresql://postgres:${password}@db.fssnacfeyrsoseibxwzw.supabase.co:5432/postgres`;

const client = new Client({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function run() {
  try {
    console.log("Connecting to Supabase...");
    await client.connect();
    console.log("Connected successfully!");

    const schemaPath = path.join(__dirname, 'schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf8');

    console.log("Applying schema...");
    await client.query(sql);
    console.log("Schema applied successfully!");
    
  } catch(e) {
    console.error("Error applying schema:");
    console.error(e);
  } finally {
    await client.end();
  }
}

run();
