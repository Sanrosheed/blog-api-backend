import { Router } from "express";
import {
  createBlog,
  listBlogs,
  getBlog,
  updateBlog,
} from "../controllers/blogController";

import { requireAuth } from "../middleware/auth";
import upload from "../utils/uploader";

const router = Router();

/**
 * @openapi
 * /api/blogs:
 *   get:
 *     summary: List blogs
 *     tags: [Blogs]
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/", listBlogs);

/**
 * @openapi
 * /api/blogs/{id}:
 *   get:
 *     summary: Get blog by id
 *     tags: [Blogs]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 *       404:
 *         description: Not found
 */
router.get("/:id", getBlog);

/**
 * @openapi
 * /api/blogs:
 *   post:
 *     summary: Create a blog (auth required)
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [title, content]
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         description: Unauthorized
 */
router.post("/", requireAuth, upload.single("image"), createBlog);

/**
 * @openapi
 * /api/blogs/{id}:
 *   post:
 *     summary: Update a blog (auth required)
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: OK
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.put("/:id", requireAuth, upload.single("image"), updateBlog);

export default router;
