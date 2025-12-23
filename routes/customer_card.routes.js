const express = require("express");
const router = express.Router();
const customerCardController = require("../controllers/customer_card.controller");

/**
 * @swagger
 * tags:
 *   - name: Customer Cards
 *     description: Mijoz kartalari boshqaruvi
 */

/**
 * @swagger
 * /api/customer-card/create:
 *   post:
 *     summary: Yangi customer card yaratish
 *     tags: [Customer Cards]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: number
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Customer card yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post(
  "/customer-card/create",
  customerCardController.createCustomerCard
);

/**
 * @swagger
 * /api/customer-cards:
 *   get:
 *     tags: [Customer Cards]
 *     summary: Barcha customer cardlarni olish
 *     responses:
 *       200:
 *         description: Customer cardlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/customer-cards",
  customerCardController.getCustomerCards
);

/**
 * @swagger
 * /api/customer-cards/{id}:
 *   get:
 *     tags: [Customer Cards]
 *     summary: Customer cardni ID orqali olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer Card
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/customer-cards/:id",
  customerCardController.getCustomerCardById
);

/**
 * @swagger
 * /api/customer-cards/{id}:
 *   put:
 *     tags: [Customer Cards]
 *     summary: Customer cardni yangilash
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
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Yangilandi
 *       400:
 *         description: Xato ma'lumot
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put(
  "/customer-cards/:id",
  customerCardController.updateCustomerCard
);

/**
 * @swagger
 * /api/customer-cards/{id}:
 *   delete:
 *     tags: [Customer Cards]
 *     summary: Customer cardni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: O‘chirildi
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete(
  "/customer-cards/:id",
  customerCardController.deleteCustomerCard
);

module.exports = router;
