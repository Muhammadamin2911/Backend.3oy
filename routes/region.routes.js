const express = require("express");
const router = express.Router();
const regionController = require("../controllers/region.controller");

/**
 * @swagger
 * tags:
 *   - name: Regions
 *     description: Region boshqaruvi
 */

/**
 * @swagger
 * /api/region/create:
 *   post:
 *     summary: Yangi region yaratish
 *     tags: [Regions]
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
 *                 example: Toshkent viloyati
 *     responses:
 *       201:
 *         description: Region yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/region/create", regionController.createRegion);

/**
 * @swagger
 * /api/regions:
 *   get:
 *     summary: Barcha regionlarni olish
 *     tags: [Regions]
 *     responses:
 *       200:
 *         description: Regionlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/regions", regionController.getRegions);

/**
 * @swagger
 * /api/regions/{id}:
 *   get:
 *     summary: Regionni ID orqali olish
 *     tags: [Regions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Region topildi
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/regions/:id", regionController.getRegionById);

/**
 * @swagger
 * /api/regions/{id}:
 *   put:
 *     summary: Regionni yangilash
 *     tags: [Regions]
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
 *         description: Region yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/regions/:id", regionController.updateRegion);

/**
 * @swagger
 * /api/regions/{id}:
 *   delete:
 *     summary: Regionni o‘chirish
 *     tags: [Regions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Region o‘chirildi
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/regions/:id", regionController.deleteRegion);

module.exports = router;
