import express from "express";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

let posts = [
  {
    id: uuidv4(),
    title: "Welcome to Inkwell",
    author: "The Editors",
    category: "Meta",
    body: "This is your new blog — a quiet space to think, write, and share ideas. Every great essay starts with a single sentence. What will yours be?\n\nInkwell is built for writers who care about words. Simple, focused, and distraction-free. Create your first post using the button above, and let your ideas breathe.",
    createdAt: new Date("2025-01-10T09:00:00"),
  },
  {
    id: uuidv4(),
    title: "On the Art of Slow Reading",
    author: "A. Whitmore",
    category: "Essays",
    body: "We live in an age of skimming. Headlines replace articles, summaries replace books, and bullet points replace paragraphs. Yet something profound happens when you slow down and read deeply.\n\nSlow reading is not about reading slowly for its own sake — it is about giving a text the attention it deserves. It means pausing to re-read a sentence that struck you, following a footnote down a rabbit hole, or sitting with ambiguity rather than rushing toward conclusions.\n\nThe rewards are subtle but lasting. You begin to hear the author's voice. You notice patterns. You disagree more precisely and agree more meaningfully. In a distracted world, slow reading is an act of resistance.",
    createdAt: new Date("2025-02-14T14:23:00"),
  },
];

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });
}

app.get("/", (req, res) => {
  const sorted = [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.render("index", { posts: sorted, formatDate });
});

app.get("/posts/new", (req, res) => {
  res.render("new", { error: null });
});

app.post("/posts", (req, res) => {
  const { title, author, category, body } = req.body;
  if (!title?.trim() || !body?.trim()) {
    return res.render("new", { error: "Title and body are required." });
  }
  posts.unshift({
    id: uuidv4(),
    title: title.trim(),
    author: author?.trim() || "Anonymous",
    category: category?.trim() || "Uncategorized",
    body: body.trim(),
    createdAt: new Date(),
  });
  res.redirect("/");
});

app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.redirect("/");
  res.render("post", { post, formatDate });
});

app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.redirect("/");
  res.render("edit", { post, error: null });
});

app.post("/posts/:id/update", (req, res) => {
  const idx = posts.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.redirect("/");
  const { title, author, category, body } = req.body;
  if (!title?.trim() || !body?.trim()) {
    return res.render("edit", { post: posts[idx], error: "Title and body are required." });
  }
  posts[idx] = { ...posts[idx], title: title.trim(), author: author?.trim() || "Anonymous", category: category?.trim() || "Uncategorized", body: body.trim() };
  res.redirect(`/posts/${req.params.id}`);
});

app.post("/posts/:id/delete", (req, res) => {
  posts = posts.filter((p) => p.id !== req.params.id);
  res.redirect("/");
});

app.listen(PORT, () => console.log(`Inkwell running at http://localhost:${PORT}`));
