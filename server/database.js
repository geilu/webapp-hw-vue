// server/database.js
const { Pool } = require("pg");

const config = {
  user: "postgres",
  password: "password",
  host: "localhost",
  port: 5432,
};
const DB_NAME = "webappProject";

// Pool for the app itself (connects lazily, so it's safe to create before the DB exists)
const pool = new Pool({ ...config, database: DB_NAME });

async function createDatabaseIfMissing() {
  // Connect to the default "postgres" database, since webappProject may not exist yet
  const admin = new Pool({ ...config, database: "postgres" });
  try {
    const { rowCount } = await admin.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [DB_NAME]
    );
    if (rowCount === 0) {
      await admin.query(`CREATE DATABASE "${DB_NAME}"`);
      console.log(`Database "${DB_NAME}" created`);
    }
  } finally {
    await admin.end();
  }
}

async function createTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      user_id   SERIAL PRIMARY KEY,
      username  TEXT UNIQUE NOT NULL,
      email     TEXT UNIQUE NOT NULL,
      password  TEXT NOT NULL,
      image_url TEXT
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      post_id      SERIAL PRIMARY KEY,
      poster_id    INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
      image_url    TEXT,
      post_content TEXT NOT NULL,
      post_date    TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
}
async function seedData() {
  // 1. the user (skipped if the username or email already exists)
  await pool.query(`
    INSERT INTO users (username, email, password)
    VALUES ('drblight', 'drblight@example.com', 'seeded-account-no-login')
    ON CONFLICT DO NOTHING;
  `);

  // 2. the post (skipped if drblight already has this exact post)
  await pool.query(`
    INSERT INTO posts (poster_id, post_content)
    SELECT u.user_id, 'the plague'
    FROM users u
    WHERE u.username = 'drblight'
      AND NOT EXISTS (
        SELECT 1 FROM posts p
        WHERE p.poster_id = u.user_id AND p.post_content = 'the plague'
      );
  `);
}
async function initDb() {
  await createDatabaseIfMissing();
  await createTables();
  await seedData();
  console.log("Database and tables are ready");
}

module.exports = { pool, initDb };
