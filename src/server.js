import Fastify from "fastify";
import fastifyView from "@fastify/view";
import fastifyStatic from "@fastify/static";
import ejs from "ejs";
import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const app = Fastify({ logger: true });
const __dirname = dirname(dirname(fileURLToPath(import.meta.url)));
const db = new Database(join(__dirname, "db/fastify-sqlite.db"));

app.register(fastifyView, { engine: { ejs } });
app.register(fastifyStatic, { root: join(__dirname, "public") });

app.get("/", (req, reply) => {
  const posts = db.prepare("SELECT * FROM posts").all();
  reply.view("templates/index.ejs", { posts });
});

app.get("/posts/:id", (req, reply) => {
  const post = db
    .prepare("SELECT * FROM posts WHERE id = ?")
    .get(req.params.id);
  if (!post) return reply.code(404).send("Article non trouvé");
  reply.view("templates/post-detail.ejs", { post });
});

const start = async () => {
  try {
    await app.listen({ port: 3000 });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
