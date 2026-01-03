import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import routes from "./routes/index.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();

// CONNECT TO DATABASE
connectDB();

// MIDDLEWARES
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// API ROUTES
app.use("/api", routes);

// DEFAULT ROUTE with API documentation 

app.get("/", (req, res) => {
  res.json({
    message: "Warehouse Operations Management API",
    version: "2.0.0",
    description: "Welcome! Access the available API endpoints below:",
    endpoints: {
      departments: "/api/departments",
      vendors: "/api/vendors",
      items: "/api/items",
      inventoryLogs: "/api/inventory-logs",
      reorderAlerts: "/api/items/alerts/reorder",
    },
  });
});

// START THE SERVER

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
