// db/populate.js
const { Client } = require("pg");

const SQL = `
    DROP TABLE IF EXISTS users;

    CREATE TABLE users (
        name VARCHAR(255) NOT NULL    
    );

    INSERT INTO users (name) VALUES ('Jon'), ('Emma');
`;

async function main() {
    console.log("seeding...");
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
    });
    await client.connect();
    await client.query(SQL);
    await client.end();
    console.log("done");
}

main();