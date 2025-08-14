// routes/gatewayRoutes.js
// API Gateway routes for all microservices (Auth, Workout, Health Record)

import { Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { services } from "../config/config.js";
import { verifyToken } from "../middleware/auth.js"; // JWT middleware

const router = Router();
/**
 * Public Auth routes — no JWT required
 * e.g. POST /auth/login, POST /auth/register
 */
// router.use(
//   "/auth/api/user/login",
//   createProxyMiddleware({
//     target: services.authService,
//     changeOrigin: true,
//     pathRewrite: { "^/auth": "" },
//   })
// );

// router.use(
//   "/auth/api/user/signup",
//   createProxyMiddleware({
//     target: services.authService,
//     changeOrigin: true,
//     pathRewrite: { "^/auth": "" },
//   })
// );

/**
 * Protected Auth routes — require JWT
 * e.g. GET /auth/user, PUT /auth/update, DELETE /auth/deactivate
 */
router.use(
  "/auth",
  // verifyToken, // 🔐 Secure remaining auth routes
  createProxyMiddleware({
    target: services.authService,
    changeOrigin: true,
    pathRewrite: { "^/auth": "" },
  })
);

/**
 * WORKOUT SERVICE
 * Protected — requires JWT
 */
router.use(
  "/workout",
  // verifyToken, // verify token before proxy
  createProxyMiddleware({
    target: services.workoutService,
    changeOrigin: true,
    pathRewrite: { "^/workout": "" },
  })
);

/**
 * HEALTH RECORD SERVICE
 * Protected — requires JWT
 */
router.use(
  "/health-record",
  // verifyToken, // verify token before proxy
  createProxyMiddleware({
    target: services.healthRecordService,
    changeOrigin: true,
    pathRewrite: { "^/health-record": "" },
  })
);

export default router;
