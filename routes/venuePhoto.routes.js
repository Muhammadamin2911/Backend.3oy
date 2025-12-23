const express = require("express");
const router = express.Router();
const venuePhotoController = require("../controllers/venuePhoto.controller");

/**
 * @swagger
 * tags:
 *   - name: VenuePhotos
 *     description: Venue photo boshqaruvi
 */

/**
 * @swagger
 * /api/venue_photo/create:
 *   post:
 *     summary: Yangi venue photo yaratish
 *     tags: [VenuePhotos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - url
 *             properties:
 *               venueId:
 *                 type: integer
 *                 example: 1
 *               url:
 *                 type: string
 *                 example: https://example.com/photo1.jpg
 *     responses:
 *       201:
 *         description: Venue photo muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/venue_photo/create", venuePhotoController.createVenuePhoto);

/**
 * @swagger
 * /api/venue_photos:
 *   get:
 *     summary: Barcha venue photo larni olish
 *     tags: [VenuePhotos]
 *     responses:
 *       200:
 *         description: Venue photo lar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/venue_photos", venuePhotoController.getVenuePhotos);

/**
 * @swagger
 * /api/venue_photos/{id}:
 *   get:
 *     summary: Venue photo ni ID orqali olish
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Venue photo topildi
 *       404:
 *         description: Venue photo topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/venue_photos/:id", venuePhotoController.getVenuePhotoById);

/**
 * @swagger
 * /api/venue_photos/{id}:
 *   put:
 *     summary: Venue photo ma’lumotlarini yangilash
 *     tags: [VenuePhotos]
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
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Venue photo muvaffaqiyatli yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Venue photo topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/venue_photos/:id", venuePhotoController.updateVenuePhoto);

/**
 * @swagger
 * /api/venue_photos/{id}:
 *   delete:
 *     summary: Venue photo ni o‘chirish
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       204:
 *         description: Venue photo o‘chirildi
 *       404:
 *         description: Venue photo topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/venue_photos/:id", venuePhotoController.deleteVenuePhoto);

module.exports = router;
