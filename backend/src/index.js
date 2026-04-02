import "dotenv/config";
import express from "express";
import cors from "cors";
import { ensureSchema, pool } from "./db.js";

const app = express();
const PORT = Number(process.env.PORT || 3000);
const APP_NAME = process.env.APP_NAME || "Todo App";

app.use(cors());
app.use(express.json());

function aboutPayload() {
  return {
    fullName: process.env.STUDENT_NAME || "Võ Minh Huy",
    studentId: process.env.STUDENT_ID || "2251220049",
    className: process.env.STUDENT_CLASS || "22CT1",
    appName: APP_NAME,
  };
}

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/about", (_req, res) => {
  res.json(aboutPayload());
});

app.get("/api/about", (_req, res) => {
  res.json(aboutPayload());
});

app.get("/api/todos", async (_req, res) => {
  const result = await pool.query(
    "SELECT id, title, completed, created_at FROM todos ORDER BY created_at DESC;"
  );
  res.json(result.rows);
});

app.post("/api/todos", async (req, res) => {
  const title = (req.body?.title || "").trim();

  if (!title) {
    return res.status(400).json({ message: "title is required" });
  }

  const result = await pool.query(
    "INSERT INTO todos (title, completed) VALUES ($1, FALSE) RETURNING id, title, completed, created_at;",
    [title]
  );
  return res.status(201).json(result.rows[0]);
});

app.put("/api/todos/:id", async (req, res) => {
  const id = Number(req.params.id);
  const title = req.body?.title;
  const completed = req.body?.completed;

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "invalid id" });
  }

  const current = await pool.query(
    "SELECT id, title, completed FROM todos WHERE id = $1;",
    [id]
  );

  if (current.rowCount === 0) {
    return res.status(404).json({ message: "todo not found" });
  }

  const nextTitle = typeof title === "string" && title.trim() ? title.trim() : current.rows[0].title;
  const nextCompleted = typeof completed === "boolean" ? completed : current.rows[0].completed;

  const result = await pool.query(
    "UPDATE todos SET title = $1, completed = $2 WHERE id = $3 RETURNING id, title, completed, created_at;",
    [nextTitle, nextCompleted, id]
  );

  return res.json(result.rows[0]);
});

app.delete("/api/todos/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "invalid id" });
  }

  const result = await pool.query("DELETE FROM todos WHERE id = $1 RETURNING id;", [id]);

  if (result.rowCount === 0) {
    return res.status(404).json({ message: "todo not found" });
  }

  return res.status(204).send();
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "internal server error" });
});

async function start() {
  await ensureSchema();
  app.listen(PORT, () => {
    console.log(`${APP_NAME} backend is running on port ${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
