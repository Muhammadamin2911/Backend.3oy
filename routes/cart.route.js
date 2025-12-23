const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cart.controller");

/**
 * @swagger
 * tags:
 *   - name: Carts
 *     description: Savatcha (cart) boshqaruvi
 */

/**
 * @swagger
 * /api/cart/create:
 *   post:
 *     summary: Yangi cart yaratish
 *     tags: [Carts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: number
 *                 example: 1
 *               finishedAt:
 *                 type: string
 *                 example: "2025-12-13T10:30:00.000Z"
 *               status_id:
 *                 type: number
 *                 example: 1
 *     responses:
 *       201:
 *         description: Cart muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Ichki server xatosi
 */
router.post("/cart/create", cartController.createCart);

/**
 * @swagger
 * /api/carts:
 *   get:
 *     tags: [Carts]
 *     summary: Barcha cartlarni olish
 *     responses:
 *       200:
 *         description: Cartlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/carts", cartController.getCarts);

/**
 * @swagger
 * /api/carts/{id}:
 *   get:
 *     tags: [Carts]
 *     summary: Cartni ID orqali olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart ma’lumotlari
 *       404:
 *         description: Cart topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/carts/:id", cartController.getCartById);

/**
 * @swagger
 * /api/carts/{id}:
 *   put:
 *     tags: [Carts]
 *     summary: Cartni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: number
 *               finishedAt:
 *                 type: string
 *               status_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: Cart yangilandi
 *       400:
 *         description: Noto‘g‘ri ma’lumot
 *       404:
 *         description: Cart topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/carts/:id", cartController.updateCart);

/**
 * @swagger
 * /api/carts/{id}:
 *   delete:
 *     tags: [Carts]
 *     summary: Cartni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Cart o‘chirildi
 *       404:
 *         description: Cart topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/carts/:id", cartController.deleteCart);

module.exports = router;
