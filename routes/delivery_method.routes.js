const express = require("express");
const router = express.Router();
const deliveryMethodController = require("../controllers/delivery_method.controller");

/**
 * @swagger
 * tags:
 *   - name: Delivery Methods
 *     description: Yetkazib berish usullari boshqaruvi
 */

/**
 * @swagger
 * /api/delivery-method/create:
 *   post:
 *     summary: Yangi delivery method yaratish
 *     tags: [Delivery Methods]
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
 *         description: Delivery Method yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post(
  "/delivery-method/create",
  deliveryMethodController.createDeliveryMethod
);

/**
 * @swagger
 * /api/delivery-methods:
 *   get:
 *     tags: [Delivery Methods]
 *     summary: Barcha delivery methodlarni olish
 *     responses:
 *       200:
 *         description: Delivery methodlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/delivery-methods",
  deliveryMethodController.getDeliveryMethods
);

/**
 * @swagger
 * /api/delivery-methods/{id}:
 *   get:
 *     tags: [Delivery Methods]
 *     summary: Delivery methodni ID orqali olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Delivery Method
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/delivery-methods/:id",
  deliveryMethodController.getDeliveryMethodById
);

/**
 * @swagger
 * /api/delivery-methods/{id}:
 *   put:
 *     tags: [Delivery Methods]
 *     summary: Delivery methodni yangilash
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
 *         description: Yangilandi
 *       400:
 *         description: Xato ma'lumot
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put(
  "/delivery-methods/:id",
  deliveryMethodController.updateDeliveryMethod
);

/**
 * @swagger
 * /api/delivery-methods/{id}:
 *   delete:
 *     tags: [Delivery Methods]
 *     summary: Delivery methodni o‘chirish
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
  "/delivery-methods/:id",
  deliveryMethodController.deleteDeliveryMethod
);

module.exports = router;
