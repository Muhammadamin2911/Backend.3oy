const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/booking.controller");

/**
 * @swagger
 * tags:
 *   - name: Booking
 *     description: Booking boshqaruvi
 */

/**
 * @swagger
 * /api/booking/create:
 *   post:
 *     summary: Yangi booking yaratish
 *     tags: [Booking]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cart_id:
 *                 type: number
 *               finished:
 *                 type: string
 *                 format: date-time
 *               payment_method_id:
 *                 type: number
 *               delivery_method_id:
 *                 type: number
 *               discount_coupon_id:
 *                 type: number
 *               status_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: Booking yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Ichki server xatosi
 */
router.post("/booking/create", bookingController.createBooking);

/**
 * @swagger
 * /api/bookings:
 *   get:
 *     tags: [Booking]
 *     summary: Barcha bookinglarni olish
 *     responses:
 *       200:
 *         description: Bookinglar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/bookings", bookingController.getBookings);

/**
 * @swagger
 * /api/bookings/{id}:
 *   get:
 *     tags: [Booking]
 *     summary: Bookingni ID orqali olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking ma'lumotlari
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/bookings/:id", bookingController.getBookingById);

/**
 * @swagger
 * /api/bookings/{id}:
 *   put:
 *     tags: [Booking]
 *     summary: Bookingni yangilash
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
 *               cart_id:
 *                 type: number
 *               finished:
 *                 type: string
 *                 format: date-time
 *               payment_method_id:
 *                 type: number
 *               delivery_method_id:
 *                 type: number
 *               discount_coupon_id:
 *                 type: number
 *               status_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: Booking yangilandi
 *       400:
 *         description: Xato ma'lumot
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/bookings/:id", bookingController.updateBooking);

/**
 * @swagger
 * /api/bookings/{id}:
 *   delete:
 *     tags: [Booking]
 *     summary: Bookingni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Booking o‘chirildi
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/bookings/:id", bookingController.deleteBooking);

module.exports = router;
