import express from "express";
import { readBlogPosts, readPages, readServices, writeBlogPosts, writePages } from "../db/init.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Get admin stats
router.get("/stats", authMiddleware, (req, res) => {
  const services = readServices();
  const pages = readPages();
  const posts = readBlogPosts();
  res.json({
    services: services.length,
    pages: pages.length,
    blogs: posts.length,
    users: 1,
  });
});

router.get("/pages", authMiddleware, (req, res) => {
  res.json(readPages());
});

router.post("/pages", authMiddleware, (req, res) => {
  const { title, slug, excerpt, status } = req.body;
  if (!title || !slug) {
    return res.status(400).json({ message: "Title and slug required" });
  }

  const pages = readPages();
  const page = {
    id: Date.now().toString(),
    title,
    slug,
    excerpt: excerpt || "",
    status: status || "draft",
    updatedAt: new Date().toISOString(),
  };
  pages.push(page);
  writePages(pages);
  res.status(201).json(page);
});

router.put("/pages/:id", authMiddleware, (req, res) => {
  const pages = readPages();
  const index = pages.findIndex((page) => page.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Page not found" });
  }

  pages[index] = {
    ...pages[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  writePages(pages);
  res.json(pages[index]);
});

router.delete("/pages/:id", authMiddleware, (req, res) => {
  const pages = readPages();
  const filtered = pages.filter((page) => page.id !== req.params.id);
  if (filtered.length === pages.length) {
    return res.status(404).json({ message: "Page not found" });
  }
  writePages(filtered);
  res.json({ message: "Page deleted" });
});

router.get("/blog", authMiddleware, (req, res) => {
  res.json(readBlogPosts());
});

router.post("/blog", authMiddleware, (req, res) => {
  const { title, slug, excerpt, body, status } = req.body;
  if (!title || !slug || !body) {
    return res.status(400).json({ message: "Title, slug, and body required" });
  }

  const posts = readBlogPosts();
  const post = {
    id: Date.now().toString(),
    title,
    slug,
    excerpt: excerpt || "",
    body,
    status: status || "draft",
    createdAt: new Date().toISOString(),
  };
  posts.push(post);
  writeBlogPosts(posts);
  res.status(201).json(post);
});

router.put("/blog/:id", authMiddleware, (req, res) => {
  const posts = readBlogPosts();
  const index = posts.findIndex((post) => post.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts[index] = {
    ...posts[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  writeBlogPosts(posts);
  res.json(posts[index]);
});

router.delete("/blog/:id", authMiddleware, (req, res) => {
  const posts = readBlogPosts();
  const filtered = posts.filter((post) => post.id !== req.params.id);
  if (filtered.length === posts.length) {
    return res.status(404).json({ message: "Post not found" });
  }
  writeBlogPosts(filtered);
  res.json({ message: "Post deleted" });
});

export default router;
