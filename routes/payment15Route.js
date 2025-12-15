const { Router } = require("express");
const { 
    payment15Register,
    getPayment15,
    upsertPayment15,
    getPayment15ById, 
    deletePayment15 
} = require("../controllers/payment15Controller");

const {
    paymentValidationSchema,
    paymentValidationSchemaUpdate
} = require("../validation/payment15Validation");

const payment15 = Router();

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};


/**
 * @swagger
 * tags:
 *   - name: Payment15
 *     description: Payment15 API
 */


/**
 * @swagger
 * components:
 *   schemas:
 *     Payment15:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: Primary key
 *           example: 1
 *         student_id:
 *           type: integer
 *           description: Student ID
 *           example: 12
 *         payment_last_date:
 *           type: string
 *           format: date
 *           description: Oxirgi to'lov muddati
 *           example: "2025-01-10"
 *         payment_date:
 *           type: string
 *           format: date
 *           description: To'lov qilingan sana
 *           example: "2025-01-07"
 *         price:
 *           type: number
 *           format: decimal
 *           description: To'lov summasi
 *           example: 150000.50
 *         is_paid:
 *           type: boolean
 *           description: To'lov qilinganmi
 *           example: true
 *         total_attent:
 *           type: integer
 *           description: Umumiy darslar soni
 *           example: 24
 */


/**
 * @swagger
 * /payment15/payment15Register:
 *   post:
 *     summary: Register a new Payment15
 *     tags: [Payment15]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment15'
 *     responses:
 *       201:
 *         description: Payment15 registered successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
payment15.post("/payment15Register", validateSchema(paymentValidationSchema), payment15Register);


/**
 * @swagger
 * /payment15/getPayment15:
 *   get:
 *     summary: Get all Payment15 entries
 *     tags: [Payment15]
 *     responses:
 *       200:
 *         description: List of Payment15 items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Payment15'
 *       500:
 *         description: Internal Server Error
 */
payment15.get("/getPayment15", getPayment15);


/**
 * @swagger
 * /payment15/updatePayment15/{id}:
 *   put:
 *     summary: Update or insert a Payment15 by ID
 *     tags: [Payment15]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment15'
 *     responses:
 *       200:
 *         description: Payment15 updated successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
payment15.put("/updatePayment15/:id", validateSchema(paymentValidationSchemaUpdate), upsertPayment15);


/**
 * @swagger
 * /payment15/getPayment15ById/{id}:
 *   get:
 *     summary: Get a Payment15 by ID
 *     tags: [Payment15]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Payment15 item
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment15'
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
payment15.get("/getPayment15ById/:id", getPayment15ById);


/**
 * @swagger
 * /payment15/deletePayment15/{id}:
 *   delete:
 *     summary: Delete a Payment15 by ID
 *     tags: [Payment15]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Payment15 deleted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
payment15.delete("/deletePayment15/:id", deletePayment15);


module.exports = {
    payment15,
};
