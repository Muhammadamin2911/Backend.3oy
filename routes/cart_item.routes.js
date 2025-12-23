const express = require("express");
const router = express.Router();
const cartItemController = require("../controllers/cart_item.controller");

/**
 * @swagger
 * tags:
 *   - name: Cart Item
 *     description: Savatchadagi mahsulotlar boshqaruvi
 */

/**
 * @swagger
 * /api/cart-item/create:
 *   post:
 *     summary: Yangi cart item yaratish
 *     tags: [Cart Item]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: number
 *               cart_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: Cart item yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/cart-item/create", cartItemController.createCartItem);

/**
 * @swagger
 * /api/cart-items:
 *   get:
 *     tags: [Cart Item]
 *     summary: Barcha cart itemlarni olish
 *     responses:
 *       200:
 *         description: Cart itemlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/cart-items", cartItemController.getCartItems);

/**
 * @swagger
 * /api/cart-items/{id}:
 *   get:
 *     tags: [Cart Item]
 *     summary: Cart itemni ID orqali olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart Item
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/cart-items/:id", cartItemController.getCartItemById);

/**
 * @swagger
 * /api/cart-items/{id}:
 *   put:
 *     tags: [Cart Item]
 *     summary: Cart itemni yangilash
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
 *               ticket_id:
 *                 type: number
 *               cart_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: Yangilandi
 *       400:
 *         description: Xato ma'lumot
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/cart-items/:id", cartItemController.updateCartItem);

/**
 * @swagger
 * /api/cart-items/{id}:
 *   delete:
 *     tags: [Cart Item]
 *     summary: Cart itemni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: O‘chirildi
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/cart-items/:id", cartItemController.deleteCartItem);

module.exports = router;
