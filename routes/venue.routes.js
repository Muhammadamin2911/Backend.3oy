const express = require("express");
const router = express.Router();
const venueController = require("../controllers/venue.controller");

/**
 * @swagger
 * tags:
 *   - name: Venues
 *     description: Venue (joy) boshqaruvi
 */

/**
 * @swagger
 * /api/venue/create:
 *   post:
 *     summary: Yangi venue yaratish
 *     tags: [Venues]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *               - regionid
 *               - districtid
 *             properties:
 *               name:
 *                 type: string
 *                 example: Humo Arena
 *               address:
 *                 type: string
 *                 example: Toshkent shahri
 *               location:
 *                 type: string
 *                 example: 41.3111,69.2797
 *               site:
 *                 type: string
 *                 example: https://humoarena.uz
 *               phone:
 *                 type: string
 *                 example: +998901234567
 *               schema:
 *                 type: string
 *                 example: arena_schema.png
 *               regionid:
 *                 type: integer
 *                 example: 1
 *               districtid:
 *                 type: integer
 *                 example: 10
 *     responses:
 *       201:
 *         description: Venue muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/venue/create", venueController.createVenue);

/**
 * @swagger
 * /api/venues:
 *   get:
 *     summary: Barcha venue larni olish
 *     tags: [Venues]
 *     responses:
 *       200:
 *         description: Venue lar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/venues", venueController.getVenues);

/**
 * @swagger
 * /api/venues/{id}:
 *   get:
 *     summary: Venue ni ID orqali olish
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Venue topildi
 *       404:
 *         description: Venue topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/venues/:id", venueController.getVenueById);

/**
 * @swagger
 * /api/venues/{id}:
 *   put:
 *     summary: Venue ma’lumotlarini yangilash
 *     tags: [Venues]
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
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionid:
 *                 type: integer
 *               districtid:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Venue muvaffaqiyatli yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Venue topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/venues/:id", venueController.updateVenue);

/**
 * @swagger
 * /api/venues/{id}:
 *   delete:
 *     summary: Venue ni o‘chirish
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       204:
 *         description: Venue o‘chirildi
 *       404:
 *         description: Venue topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/venues/:id", venueController.deleteVenue);

module.exports = router;
