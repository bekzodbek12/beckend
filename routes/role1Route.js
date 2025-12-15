const { Router } = require("express");
const { 
    role1Register,
    getRole1,
    upsertRole1,
    getRole1ById, 
    deleteRole1 
} = require("../controllers/role1Controller");

const { role1Validation, role1ValidationUpdate } = require("../validation/role1Validation");

const role1 = Router();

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
 *   - name: Role1
 *     description: Role1 API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Role1:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the Role1
 *           example: Admin
 */


/**
 * @swagger
 * /role1/role1Register:
 *   post:
 *     summary: Register a new Role1
 *     tags: [Role1]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Role1'
 *     responses:
 *       201:
 *         description: Role1 registered successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
role1.post("/role1Register", validateSchema(role1Validation), role1Register);


/**
 * @swagger
 * /role1/getRole1:
 *   get:
 *     summary: Get all Role1 entries
 *     tags: [Role1]
 *     responses:
 *       200:
 *         description: List of Role1 items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Role1'
 *       500:
 *         description: Internal Server Error
 */
role1.get("/getRole1", getRole1);


/**
 * @swagger
 * /role1/updateRole1/{id}:
 *   put:
 *     summary: Update or Insert a Role1 by ID
 *     tags: [Role1]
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
 *             $ref: '#/components/schemas/Role1'
 *     responses:
 *       201:
 *         description: Role1 upserted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
role1.put("/updateRole1/:id", validateSchema(role1ValidationUpdate), upsertRole1);


/**
 * @swagger
 * /role1/getRole1ById/{id}:
 *   get:
 *     summary: Get Role1 by ID
 *     tags: [Role1]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Role1 item
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Role1'
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
role1.get("/getRole1ById/:id", getRole1ById);


/**
 * @swagger
 * /role1/deleteRole1/{id}:
 *   delete:
 *     summary: Delete Role1 by ID
 *     tags: [Role1]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Role1 deleted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
role1.delete("/deleteRole1/:id", deleteRole1);

module.exports = { role1 };
