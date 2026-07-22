import express from "express";
import path from "path";
import url from "url";

const app = express();
const PORT = process.env.PORT;

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/*
app.get("/", (req, res) => {
  res.send({ message: "Hello World" });
});

app.get("/about", (req, res) => {
  res.send({ message: "About Page" });
});

app.get("/html-home", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
*/
const posts = [
  {
    id: 1,
    title: "First Post",
    content: "This is the first post",
  },
  {
    id: 2,
    title: "Second Post",
    content: "This is the second post",
  },
  {
    id: 3,
    title: "Third Post",
    content: "This is the third post",
  },
];

app.get("/api/posts", (request, response) => {
  // response.json(posts);
  console.log({ ...request.query }); // Query params will give [Object : null prototype] so use the object spread operator to get the actual query params
  const limit = request.query.limit
    ? parseInt(request.query.limit)
    : posts.length;
  if (!isNaN(limit) && limit > 0) {
    response.json(posts.slice(0, limit));
  } else {
    response.json(posts);
  }
});
app.get("/api/posts/:id", (request, response) => {
  const postId = parseInt(request.params.id);
  const post = posts.find((p) => p.id === postId);
  if (post) {
    response.json(post);
  } else {
    response.status(404).json({ message: "Post not found" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
