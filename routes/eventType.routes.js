const express = require("express");
const router = express.Router();
const eventTypeController = require("../controllers/eventType.controller");

/**
 * @swagger
 * tags:
 *   - name: EventTypes
 *     description: Event Type boshqaruvi
 */

/**
 * @swagger
 * /api/event_type/create:
 *   post:
 *     summary: Yangi event type yaratish
 *     tags: [EventTypes]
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
 *                 example: Konsert
 *               parent_event_type_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Event type muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post("/event_type/create", eventTypeController.createEventType);

/**
 * @swagger
 * /api/event_types:
 *   get:
 *     summary: Barcha event type larni olish
 *     tags: [EventTypes]
 *     responses:
 *       200:
 *         description: Event type lar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/event_types", eventTypeController.getEventTypes);

/**
 * @swagger
 * /api/event_types/{id}:
 *   get:
 *     summary: Event type ni ID orqali olish
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Event type topildi
 *       404:
 *         description: Event type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/event_types/:id", eventTypeController.getEventTypeById);

/**
 * @swagger
 * /api/event_types/{id}:
 *   put:
 *     summary: Event type ma’lumotlarini yangilash
 *     tags: [EventTypes]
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
 *               parent_event_type_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Event type muvaffaqiyatli yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Event type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/event_types/:id", eventTypeController.updateEventType);

/**
 * @swagger
 * /api/event_types/{id}:
 *   delete:
 *     summary: Event type ni o‘chirish
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       204:
 *         description: Event type o‘chirildi
 *       404:
 *         description: Event type topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/event_types/:id", eventTypeController.deleteEventType);

module.exports = router;
