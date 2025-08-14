// server.js
// Entry point for API Gateway

// Import required modules
import express from "express"; // Web framework for handling HTTP requests
import dotenv from "dotenv"; // Loads environment variables from .env file
import helmet from "helmet"; // Secures HTTP headers for better security
import cors from "cors"; // Enables Cross-Origin Resource Sharing
import morgan from "morgan"; // HTTP request logger middleware
import gatewayRoutes from "./routes/index.js"; // All API Gateway routes

// Load environment variables from .env file into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000; // Use .env PORT or default to 3000

// Apply security & logging middlewares
app.use(helmet()); // Add secure HTTP headers to protect against common attacks
app.use(cors()); // Allow requests from different domains (CORS policy)
// app.use(morgan("combined")); // Log all HTTP requests in Apache combined format

// Health check route to verify the gateway is running
app.get("/health", (req, res) => {
  res.json({ status: "API Gateway running" });
});

// Mount all gateway routes (authentication, workout, etc.)
app.use(gatewayRoutes);

// Handle 404 errors for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler for unexpected errors
app.use((err, req, res, next) => {
  console.error("Gateway Error:", err); // Log error to server console
  res.status(500).json({ message: "Internal Gateway Error" });
});

// Start the API Gateway server
app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
});
