const express = require("express");
const router = express.Router();
const eventController = require("../controllers/event.controller");

/**
 * @swagger
 * tags:
 *   - name: Event
 *     description: Eventlar boshqaruvi
 */

/**
 * @swagger
 * /api/event/create:
 *   post:
 *     summary: Yangi event yaratish
 *     tags: [Event]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - start_date
 *               - start_time
 *               - finish_date
 *               - finish_time
 *               - parent_event_type_id
 *               - human_category_id
 *               - venue_id
 *             properties:
 *               name:
 *                 type: number
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *                 format: date
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               parent_event_type_id:
 *                 type: number
 *               human_category_id:
 *                 type: number
 *               venue_id:
 *                 type: number
 *               lang_id:
 *                 type: number
 *               release_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Event yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/event/create", eventController.createEvent);

/**
 * @swagger
 * /api/events:
 *   get:
 *     summary: Barcha eventlarni olish
 *     tags: [Event]
 *     responses:
 *       200:
 *         description: Eventlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/events", eventController.getEvents);

/**
 * @swagger
 * /api/events/{id}:
 *   get:
 *     summary: Eventni ID orqali olish
 *     tags: [Event]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event
 *       404:
 *         description: Topilmadi
 */
router.get("/events/:id", eventController.getEventById);

/**
 * @swagger
 * /api/events/{id}:
 *   put:
 *     summary: Eventni yangilash
 *     tags: [Event]
 */
router.put("/events/:id", eventController.updateEvent);

/**
 * @swagger
 * /api/events/{id}:
 *   delete:
 *     summary: Eventni o‘chirish
 *     tags: [Event]
 */
router.delete("/events/:id", eventController.deleteEvent);

module.exports = router;
