import "dotenv/config";
import { prisma } from "./db";
import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hi from root");
});

app.post("/posts", async (req, res) => {
  const { title, content } = req.body;

  const posts = await prisma.post.create({
    data: {
      title,
      content,
    },
  });

  return res.status(200).json({ posts });
});

app.get("/posts", async (req, res) => {
  const posts = await prisma.post.findMany();
  return res.json({ posts });
});

app.listen(3003);
