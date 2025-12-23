const express = require("express");
const router = express.Router();
const humanCategoryController = require("../controllers/humanCategory.controller");

/**
 * @swagger
 * tags:
 *   - name: HumanCategories
 *     description: Human Category (yosh va jins) boshqaruvi
 */

/**
 * @swagger
 * /api/human_category/create:
 *   post:
 *     summary: Yangi human category yaratish
 *     tags: [HumanCategories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - start_age
 *               - finish_age
 *               - gender
 *             properties:
 *               name:
 *                 type: string
 *                 example: O‘smir
 *               start_age:
 *                 type: integer
 *                 example: 13
 *               finish_age:
 *                 type: integer
 *                 example: 19
 *               gender:
 *                 type: string
 *                 example: male
 *     responses:
 *       201:
 *         description: Human category muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/human_category/create", humanCategoryController.createHumanCategory);

/**
 * @swagger
 * /api/human_categories:
 *   get:
 *     summary: Barcha human category larni olish
 *     tags: [HumanCategories]
 *     responses:
 *       200:
 *         description: Human category lar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/human_categories", humanCategoryController.getHumanCategories);

/**
 * @swagger
 * /api/human_categories/{id}:
 *   get:
 *     summary: Human category ni ID orqali olish
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Human category topildi
 *       404:
 *         description: Human category topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/human_categories/:id", humanCategoryController.getHumanCategoryById);

/**
 * @swagger
 * /api/human_categories/{id}:
 *   put:
 *     summary: Human category ma’lumotlarini yangilash
 *     tags: [HumanCategories]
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
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *     responses:
 *       200:
 *         description: Human category muvaffaqiyatli yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Human category topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/human_categories/:id", humanCategoryController.updateHumanCategory);

/**
 * @swagger
 * /api/human_categories/{id}:
 *   delete:
 *     summary: Human category ni o‘chirish
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       204:
 *         description: Human category o‘chirildi
 *       404:
 *         description: Human category topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/human_categories/:id", humanCategoryController.deleteHumanCategory);

module.exports = router;
