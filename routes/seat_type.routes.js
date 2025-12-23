const express = require("express");
const router = express.Router();
const seatTypeController = require("../controllers/seat_type.controller");

/**
 * @swagger
 * tags:
 *   - name: SeatTypes
 *     description: O‘rindiq turlari
 */

/**
 * @swagger
 * /api/seat-type/create:
 *   post:
 *     summary: Yangi seat type yaratish
 *     tags: [SeatTypes]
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
 *       201:
 *         description: Seat type yaratildi
 *       400:
 *         description: Validatsiya xatosi
 */
router.post("/seat-type/create", seatTypeController.createSeatType);

/**
 * @swagger
 * /api/seat-types:
 *   get:
 *     summary: Barcha seat type larni olish
 *     tags: [SeatTypes]
 *     responses:
 *       200:
 *         description: Seat type lar ro‘yxati
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: VIP
 *       500:
 *         description: Server xatosi
 */
router.get("/seat-types", seatTypeController.getSeatTypes);


/**
 * @swagger
 * /api/seat-types/{id}:
 *   get:
 *     summary: Seat type ni ID orqali olish
 *     tags: [SeatTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Seat type ID
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Seat type topildi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: VIP
 *       404:
 *         description: Seat type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/seat-types/:id", seatTypeController.getSeatTypeById);

/**
 * @swagger
 * /api/seat-types/{id}:
 *   put:
 *     summary: Seat type ni yangilash
 *     tags: [SeatTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Seat type ID
 *         schema:
 *           type: integer
 *           example: 1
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
 *                 example: VIP
 *     responses:
 *       200:
 *         description: Seat type muvaffaqiyatli yangilandi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: VIP
 *       404:
 *         description: Seat type topilmadi
 *       400:
 *         description: Noto‘g‘ri ma’lumot
 *       500:
 *         description: Server xatosi
 */
router.put("/seat-types/:id", seatTypeController.updateSeatType);

/**
 * @swagger
 * /api/seat-types/{id}:
 *   delete:
 *     summary: Seat type ni o‘chirish
 *     tags: [SeatTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Seat type ID
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       204:
 *         description: Seat type muvaffaqiyatli o‘chirildi
 *       404:
 *         description: Seat type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/seat-types/:id", seatTypeController.deleteSeatType);

module.exports = router;
