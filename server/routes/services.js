import express from "express";
import { readServices, writeServices } from "../db/init.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Get all services
router.get("/", (req, res) => {
  const services = readServices();
  res.json(services.filter((s) => s.status === "published"));
});

// Get all services (including drafts) for admin
router.get("/admin/all", authMiddleware, (req, res) => {
  const services = readServices();
  res.json(services);
});

// Get single service
router.get("/:id", (req, res) => {
  const services = readServices();
  const service = services.find((s) => s.id === req.params.id);
  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }
  res.json(service);
});

// Create service
router.post("/", authMiddleware, (req, res) => {
  const { title, description, tags, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description required" });
  }

  const services = readServices();
  const newService = {
    id: Date.now().toString(),
    title,
    description,
    tags: tags || [],
    status: status || "draft",
    createdAt: new Date().toISOString(),
  };

  services.push(newService);
  writeServices(services);
  res.status(201).json(newService);
});

// Update service
router.put("/:id", authMiddleware, (req, res) => {
  const { title, description, tags, status } = req.body;
  const services = readServices();
  const index = services.findIndex((s) => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Service not found" });
  }

  services[index] = {
    ...services[index],
    title: title || services[index].title,
    description: description || services[index].description,
    tags: tags || services[index].tags,
    status: status || services[index].status,
    updatedAt: new Date().toISOString(),
  };

  writeServices(services);
  res.json(services[index]);
});

// Delete service
router.delete("/:id", authMiddleware, (req, res) => {
  const services = readServices();
  const filtered = services.filter((s) => s.id !== req.params.id);

  if (filtered.length === services.length) {
    return res.status(404).json({ message: "Service not found" });
  }

  writeServices(filtered);
  res.json({ message: "Service deleted" });
});

export default router;
