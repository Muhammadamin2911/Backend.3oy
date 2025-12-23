const express = require("express");
const router = express.Router();
const langController = require("../controllers/lang.controller");

/**
 * @swagger
 * tags:
 *   - name: Langs
 *     description: Til (language) boshqaruvi
 */

/**
 * @swagger
 * /api/lang/create:
 *   post:
 *     summary: Yangi til yaratish
 *     tags: [Langs]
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
 *                 example: Uzbek
 *     responses:
 *       201:
 *         description: Til muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/lang/create", langController.createLang);

/**
 * @swagger
 * /api/langs:
 *   get:
 *     summary: Barcha tillarni olish
 *     tags: [Langs]
 *     responses:
 *       200:
 *         description: Tillarning ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/langs", langController.getLangs);

/**
 * @swagger
 * /api/langs/{id}:
 *   get:
 *     summary: Tilni ID orqali olish
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Til topildi
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/langs/:id", langController.getLangById);

/**
 * @swagger
 * /api/langs/{id}:
 *   put:
 *     summary: Til ma’lumotlarini yangilash
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: English
 *     responses:
 *       200:
 *         description: Til muvaffaqiyatli yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/langs/:id", langController.updateLang);

/**
 * @swagger
 * /api/langs/{id}:
 *   delete:
 *     summary: Tilni o‘chirish
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       204:
 *         description: Til o‘chirildi
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/langs/:id", langController.deleteLang);

module.exports = router;
