const express = require("express");
const router = express.Router();
const venueTypeController = require("../controllers/venueType.controller");

/**
 * @swagger
 * tags:
 *   - name: VenueTypes
 *     description: Venue va EventType bog‘lanishi
 */

/**
 * @swagger
 * /api/venue_type/create:
 *   post:
 *     summary: VenueType yaratish
 *     tags: [VenueTypes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - typeId
 *             properties:
 *               venueId:
 *                 type: integer
 *                 example: 1
 *               typeId:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: VenueType yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/venue_type/create", venueTypeController.createVenueType);

/**
 * @swagger
 * /api/venue_types:
 *   get:
 *     summary: Barcha venue type larni olish
 *     tags: [VenueTypes]
 *     responses:
 *       200:
 *         description: VenueType ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/venue_types", venueTypeController.getVenueTypes);

/**
 * @swagger
 * /api/venue_types/{id}:
 *   get:
 *     summary: VenueType ni ID orqali olish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: VenueType topildi
 *       404:
 *         description: VenueType topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/venue_types/:id", venueTypeController.getVenueTypeById);

/**
 * @swagger
 * /api/venue_types/{id}:
 *   put:
 *     summary: VenueType yangilash
 *     tags: [VenueTypes]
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
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: VenueType yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: VenueType topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/venue_types/:id", venueTypeController.updateVenueType);

/**
 * @swagger
 * /api/venue_types/{id}:
 *   delete:
 *     summary: VenueType o‘chirish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: VenueType o‘chirildi
 *       404:
 *         description: VenueType topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/venue_types/:id", venueTypeController.deleteVenueType);

module.exports = router;
