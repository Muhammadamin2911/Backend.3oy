const express = require("express");
const router = express.Router();
const typeController = require("../controllers/type.controller");

/**
 * @swagger
 * tags:
 *   - name: Types
 *     description: Type boshqaruvi
 */

/**
 * @swagger
 * /api/type/create:
 *   post:
 *     summary: Yangi type yaratish
 *     tags: [Types]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Concert
 *     responses:
 *       201:
 *         description: Type yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/type/create", typeController.createType);

/**
 * @swagger
 * /api/types:
 *   get:
 *     summary: Barcha type larni olish
 *     tags: [Types]
 *     responses:
 *       200:
 *         description: Type lar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/types", typeController.getTypes);

/**
 * @swagger
 * /api/types/{id}:
 *   get:
 *     summary: Type ni ID orqali olish
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Type topildi
 *       404:
 *         description: Type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/types/:id", typeController.getTypeById);

/**
 * @swagger
 * /api/types/{id}:
 *   put:
 *     summary: Type ni yangilash
 *     tags: [Types]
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
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Type yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/types/:id", typeController.updateType);

/**
 * @swagger
 * /api/types/{id}:
 *   delete:
 *     summary: Type ni o‘chirish
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Type o‘chirildi
 *       404:
 *         description: Type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/types/:id", typeController.deleteType);

module.exports = router;
