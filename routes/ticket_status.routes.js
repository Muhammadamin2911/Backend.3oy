const express = require("express");
const router = express.Router();
const ticketStatusController = require("../controllers/ticket_status.controller");

/**
 * @swagger
 * tags:
 *   - name: Ticket Status
 *     description: Ticket statuslar bilan ishlash
 */

/**
 * @swagger
 * /api/ticket-status/create:
 *   post:
 *     summary: Yangi ticket status yaratish
 *     tags: [Ticket Status]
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
 *                 example: Active
 *     responses:
 *       201:
 *         description: Ticket status muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post(
  "/ticket-status/create",
  ticketStatusController.createTicketStatus
);

/**
 * @swagger
 * /api/ticket-statuses:
 *   get:
 *     summary: Barcha ticket statuslarni olish
 *     tags: [Ticket Status]
 *     responses:
 *       200:
 *         description: Ticket statuslar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/ticket-statuses",
  ticketStatusController.getTicketStatuses
);

/**
 * @swagger
 * /api/ticket-statuses/{id}:
 *   get:
 *     summary: Ticket statusni ID orqali olish
 *     tags: [Ticket Status]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Ticket status ma’lumotlari
 *       404:
 *         description: Ticket status topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/ticket-statuses/:id",
  ticketStatusController.getTicketStatusById
);

/**
 * @swagger
 * /api/ticket-statuses/{id}:
 *   put:
 *     summary: Ticket statusni yangilash
 *     tags: [Ticket Status]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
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
 *                 example: Finished
 *     responses:
 *       200:
 *         description: Ticket status yangilandi
 *       400:
 *         description: Xato ma’lumot
 *       404:
 *         description: Ticket status topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put(
  "/ticket-statuses/:id",
  ticketStatusController.updateTicketStatus
);

/**
 * @swagger
 * /api/ticket-statuses/{id}:
 *   delete:
 *     summary: Ticket statusni o‘chirish
 *     tags: [Ticket Status]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       204:
 *         description: Ticket status o‘chirildi
 *       404:
 *         description: Ticket status topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete(
  "/ticket-statuses/:id",
  ticketStatusController.deleteTicketStatus
);

module.exports = router;
