const express = require("express");
const router = express.Router();
const customerAddressController = require("../controllers/customer_address.controller");

/**
 * @swagger
 * tags:
 *   - name: Customer Address
 *     description: Mijoz manzillari boshqaruvi
 */

/**
 * @swagger
 * /api/customer-address/create:
 *   post:
 *     summary: Yangi customer address yaratish
 *     tags: [Customer Address]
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
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: number
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       201:
 *         description: Customer address yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
router.post(
  "/customer-address/create",
  customerAddressController.createCustomerAddress
);

/**
 * @swagger
 * /api/customer-addresses:
 *   get:
 *     tags: [Customer Address]
 *     summary: Barcha customer addresslarni olish
 *     responses:
 *       200:
 *         description: Customer addresslar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/customer-addresses",
  customerAddressController.getCustomerAddresses
);

/**
 * @swagger
 * /api/customer-addresses/{id}:
 *   get:
 *     tags: [Customer Address]
 *     summary: Customer addressni ID orqali olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer Address
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get(
  "/customer-addresses/:id",
  customerAddressController.getCustomerAddressById
);

/**
 * @swagger
 * /api/customer-addresses/{id}:
 *   put:
 *     tags: [Customer Address]
 *     summary: Customer addressni yangilash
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
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: number
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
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
  "/customer-addresses/:id",
  customerAddressController.updateCustomerAddress
);

/**
 * @swagger
 * /api/customer-addresses/{id}:
 *   delete:
 *     tags: [Customer Address]
 *     summary: Customer addressni o‘chirish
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
  "/customer-addresses/:id",
  customerAddressController.deleteCustomerAddress
);

module.exports = router;
