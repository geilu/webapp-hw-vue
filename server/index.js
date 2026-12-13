const express = require("express");
const { pool, initDb } = require("./database");
const cors = require("cors");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const port = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.use(cors());
app.use(cookieParser()); // Parse Cookie header and populate req.cookies with an object keyed by the cookie names.

app.get("/api/hello", (req, res) => res.json({ message: "Hello!" }));

// 1. POST /api/posts - create a post
app.post("/api/posts", async (req, res) => {
  try {
    const { poster_id, image_url, post_content } = req.body;
    const result = await pool.query(
      `INSERT INTO posts (poster_id, image_url, post_content, post_date)
       VALUES ($1, $2, $3, NOW())
       RETURNING *`,
      [poster_id, image_url, post_content]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

// 2. GET /api/posts - fetch all posts (with poster info)
app.get("/api/posts", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.post_id, p.poster_id, p.post_content, p.image_url, p.post_date,
              u.username, u.image_url AS user_image_url
       FROM posts p
       JOIN users u ON u.user_id = p.poster_id
       ORDER BY p.post_date DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

// 3. GET /api/posts/:id - fetch one post
app.get("/api/posts/:id", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.post_id, p.poster_id, p.post_content, p.image_url, p.post_date,
              u.username, u.image_url AS user_image_url
       FROM posts p
       JOIN users u ON u.user_id = p.poster_id
       WHERE p.post_id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

// 4. PUT /api/posts/:id - update a post
app.put("/api/posts/:id", async (req, res) => {
  try {
    const { image_url, post_content } = req.body;
    const result = await pool.query(
      `UPDATE posts
       SET image_url = $1, post_content = $2
       WHERE post_id = $3
       RETURNING *`,
      [image_url, post_content, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

// 5. DELETE /api/posts/:id - delete a post
app.delete("/api/posts/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM posts WHERE post_id = $1 RETURNING post_id",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.sendStatus(204);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/posts", async (req, res) => {
  try {
    await pool.query("DELETE FROM posts");
    res.sendStatus(204);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

initDb()
  .then(() => {
    app.listen(3000, () => console.log("API on port 3000"));
  })
  .catch((err) => {
    console.error("Database initialization failed:", err.message);
    process.exit(1);
  });
