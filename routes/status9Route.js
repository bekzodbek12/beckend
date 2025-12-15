const { Router } = require("express");
const { 
    status9Register,
    getStatus9,
    upsertStatus9,
    getStatus9ById, 
    deleteStatus9 
} = require("../controllers/status9Controller");

const status9 = Router();

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};

const {
    status9ValidationSchema,
    status9ValidationSchemasUpdate
} = require("../validation/status9Validation");


/**
 * @swagger
 * tags:
 *   name: Status9
 *   description: Status9 management
 */


/**
 * @swagger
 * /status9/status9Register:
 *   post:
 *     summary: Register a new Status9
 *     tags: [Status9]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status_name
 *             properties:
 *               status_name:
 *                 type: string
 *                 description: Name of the status
 *     responses:
 *       201:
 *         description: Status9 registered successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
status9.post("/status9Register", validateSchema(status9ValidationSchema), status9Register);


/**
 * @swagger
 * /status9/getStatus9:
 *   get:
 *     summary: Get all Status9
 *     tags: [Status9]
 *     responses:
 *       200:
 *         description: List of all Status9
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   status_name:
 *                     type: string
 *                     description: Name of the status
 *       500:
 *         description: Internal Server Error
 */
status9.get("/getStatus9", getStatus9);


/**
 * @swagger
 * /status9/updateStatus9/{id}:
 *   put:
 *     summary: Update or insert Status9 by ID
 *     tags: [Status9]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the Status9
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status_name:
 *                 type: string
 *                 description: Name of the status
 *     responses:
 *       200:
 *         description: Status9 updated or inserted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
status9.put("/updateStatus9/:id", validateSchema(status9ValidationSchemasUpdate), upsertStatus9);


/**
 * @swagger
 * /status9/getStatus9ById/{id}:
 *   get:
 *     summary: Get Status9 by ID
 *     tags: [Status9]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the Status9 to retrieve
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status9 data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 status_name:
 *                   type: string
 *                   description: Name of the status
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
status9.get("/getStatus9ById/:id", getStatus9ById);


/**
 * @swagger
 * /status9/deleteStatus9/{id}:
 *   delete:
 *     summary: Delete Status9 by ID
 *     tags: [Status9]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the Status9 to delete
 *         schema:
 *           type: string
 *         status_name:
 *           type: string 
 *     responses:
 *       200:
 *         description: Status9 deleted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
status9.delete("/deleteStatus9/:id", deleteStatus9);


module.exports = {
    status9,
};
