const { Router } = require("express");
const stuffRole3 = Router();

const {
  stuffRole3Register,
  getStuffRole3,
  upsertStuffRole3,
  getStuffRole3ById,
  deleteStuffRole3,
} = require("../controllers/stuffRole3Controller");

const {
  validateStuffRole,
  validateStuffRoleUpdate,
} = require("../validation/stuffRole3Validation");

// Validation middleware
const validateSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

/**
 * @swagger
 * /stuffRole3/stuffRole3Register:
 *   post:
 *     summary: "Register a new StuffRole3"
 *     tags: [StuffRole3]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               stuff_id:
 *                 type: string
 *                 description: "ID of the stuff"
 *               role_id:
 *                 type: string
 *                 description: "Role of the stuff"
 *             required:
 *               - stuff_id
 *               - role_id
 *     responses:
 *       201:
 *         description: "StuffRole3 registered successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuffRole3.post("/stuffRole3Register", validateSchema(validateStuffRole), stuffRole3Register);

/**
 * @swagger
 * /stuffRole3/getStuffRole3:
 *   get:
 *     summary: "Get all StuffRole3 entries"
 *     tags: [StuffRole3]
 *     responses:
 *       200:
 *         description: "List of StuffRole3 entries"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       stuff_id:
 *                         type: string
 *                       role_id:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuffRole3.get("/getStuffRole3", getStuffRole3);

/**
 * @swagger
 * /stuffRole3/updateStuffRole3/{id}:
 *   put:
 *     summary: "Update or insert a StuffRole3 by ID"
 *     tags: [StuffRole3]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the StuffRole3 to update or insert"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               stuff_id:
 *                 type: string
 *               role_id:
 *                 type: string
 *             required:
 *               - stuff_id
 *               - role_id
 *     responses:
 *       200:
 *         description: "StuffRole3 updated or created successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuffRole3.put("/updateStuffRole3/:id", validateSchema(validateStuffRoleUpdate), upsertStuffRole3);

/**
 * @swagger
 * /stuffRole3/getStuffRole3ById/{id}:
 *   get:
 *     summary: "Get a StuffRole3 by ID"
 *     tags: [StuffRole3]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the StuffRole3 to retrieve"
 *     responses:
 *       200:
 *         description: "StuffRole3 retrieved successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuffRole3.get("/getStuffRole3ById/:id", getStuffRole3ById);

/**
 * @swagger
 * /stuffRole3/deleteStuffRole3/{id}:
 *   delete:
 *     summary: "Delete a StuffRole3 by ID"
 *     tags: [StuffRole3]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the StuffRole3 to delete"
 *     responses:
 *       200:
 *         description: "StuffRole3 deleted successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuffRole3.delete("/deleteStuffRole3/:id", deleteStuffRole3);

module.exports = {
  stuffRole3,
};
