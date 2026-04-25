import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route to fetch mock/sync data from govt portals (placeholder logic)
  app.get("/api/projects/sync", (req, res) => {
    // In a real app, this would fetch from external REST APIs
    res.json({ message: "Sync initiated", status: "success" });
  });

  // Mock data endpoint for projects if needed
  app.get("/api/stats", (req, res) => {
    res.json({
      activeUsers: 1250,
      totalProjects: 450,
      reportsSubmitted: 89,
      problematicSites: 12
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
