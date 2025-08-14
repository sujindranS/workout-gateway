// config/services.js
// Centralized configuration for microservices

export const services = {
    authService: process.env.AUTH_SERVICE_URL || "http://localhost:5000",
    workoutService: process.env.WORKOUT_SERVICE_URL || "http://localhost:4002",
    healthRecordService: process.env.HEALTH_SERVICE_URL || "http://localhost:4003",
  };
  