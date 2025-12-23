const express = require("express");
const router = express.Router();
const districtController = require("../controllers/district.controller");

/**
 * @swagger
 * tags:
 *   - name: Districts
 *     description: District boshqaruvi
 */

/**
 * @swagger
 * /api/district/create:
 *   post:
 *     summary: Yangi district yaratish
 *     tags: [Districts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - regionId
 *             properties:
 *               name:
 *                 type: string
 *                 example: Mirzo Ulug‘bek
 *               regionId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: District muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/district/create", districtController.createDistrict);

/**
 * @swagger
 * /api/districts:
 *   get:
 *     summary: Barcha district larni olish
 *     tags: [Districts]
 *     responses:
 *       200:
 *         description: District lar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/districts", districtController.getDistricts);

/**
 * @swagger
 * /api/districts/{id}:
 *   get:
 *     summary: District ni ID orqali olish
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: District topildi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/districts/:id", districtController.getDistrictById);

/**
 * @swagger
 * /api/districts/{id}:
 *   put:
 *     summary: District ma’lumotlarini yangilash
 *     tags: [Districts]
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
 *               regionId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: District muvaffaqiyatli yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/districts/:id", districtController.updateDistrict);

/**
 * @swagger
 * /api/districts/{id}:
 *   delete:
 *     summary: District ni o‘chirish
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       204:
 *         description: District o‘chirildi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/districts/:id", districtController.deleteDistrict);

module.exports = router;
