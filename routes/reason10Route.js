const { Router } = require("express");
const { 
    reason10Register,
    getReason10,
    upsertReason10,
    getReason10ById, 
    deleteReason10 
} = require("../controllers/reason10Controller");

const { 
    Reason_lidValidation, 
    Reason_lidValidationUpdate 
} = require("../validation/reason10Validation");

const reason10 = Router();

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
 *   - name: Reason10
 *     description: Reason10 API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Reason10:
 *       type: object
 *       properties:
 *         description:
 *           type: string
 *           description: Description of the Reason10
 *           example: Sample Reason10 description
 */


/**
 * @swagger
 * /reason10/reason10Register:
 *   post:
 *     summary: Register a new Reason10
 *     tags: [Reason10]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Reason10'
 *     responses:
 *       201:
 *         description: Reason10 registered successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
reason10.post("/reason10Register", validateSchema(Reason_lidValidation), reason10Register);


/**
 * @swagger
 * /reason10/getReason10:
 *   get:
 *     summary: Get all Reason10 entries
 *     tags: [Reason10]
 *     responses:
 *       200:
 *         description: List of Reason10 items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reason10'
 *       500:
 *         description: Internal Server Error
 */
reason10.get("/getReason10", getReason10);


/**
 * @swagger
 * /reason10/updateReason10/{id}:
 *   put:
 *     summary: Update or insert a Reason10 by ID
 *     tags: [Reason10]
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
 *             $ref: '#/components/schemas/Reason10'
 *     responses:
 *       200:
 *         description: Reason10 updated or inserted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
reason10.put("/updateReason10/:id", validateSchema(Reason_lidValidationUpdate), upsertReason10);


/**
 * @swagger
 * /reason10/getReason10ById/{id}:
 *   get:
 *     summary: Get a Reason10 by ID
 *     tags: [Reason10]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reason10 item
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reason10'
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
reason10.get("/getReason10ById/:id", getReason10ById);


/**
 * @swagger
 * /reason10/deleteReason10/{id}:
 *   delete:
 *     summary: Delete a Reason10 by ID
 *     tags: [Reason10]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reason10 deleted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
reason10.delete("/deleteReason10/:id", deleteReason10);

module.exports = {
    reason10,
};
