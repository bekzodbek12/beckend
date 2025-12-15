const { Router } = require("express");
const stuff2 = Router();

const { 
    stuff2Register,
    getStuff2, 
    upsertStuff2, 
    getStuff2ById, 
    deleteStuff2 
} = require("../controllers/stuff2Controller");

const {
    registerValidationSchema,
    updateStuffValidationSchema
} = require("../validation/stuff2Validation");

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
 * /stuff2/register:
 *   post:
 *     summary: "Register a new Stuff2"
 *     tags: [Stuff2]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 description: "Name of the Stuff2"
 *               last_name:
 *                 type: string
 *                 description: last name
 *               phone_number:
 *                 type: string
 *                 description: "Call number of the Stuff2"
 *               login:
 *                 type: string
 *                 description: "login user"
 *               is_active:
 *                 type: boolean
 *                 description: "is active"
 *               parol:
 *                 type: string
 *                 description: "parol"
 *             required:
 *               - first_name
 *               - address
 *               - phone_number
 *     responses:
 *       201:
 *         description: "Stuff2 registered successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuff2.post("/register", validateSchema(registerValidationSchema), stuff2Register);

/**
 * @swagger
 * /stuff2/getStuff2:
 *   get:
 *     summary: "Get all Stuff2"
 *     tags: [Stuff2]
 *     responses:
 *       200:
 *         description: "List of all Stuff2"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 innerData:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       login:
 *                         type: string
 *                       first_name:
 *                         type: string
 *                       last_name:
 *                         type: string
 *                       address:
 *                         type: string
 *                       phone_number:
 *                         type: string
 *       404:
 *         description: "Not Found"
 *       500:
 *         description: "Server Error"
 */
stuff2.get("/getStuff2", getStuff2);

/**
 * @swagger
 * /stuff2/updateStuff2/{id}:
 *   put:
 *     summary: "Update a Stuff2 by ID"
 *     tags: [Stuff2]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the Stuff2 to upsert"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               address:
 *                 type: string
 *               phone_number:
 *                 type: string
 *             required:
 *               - first_name
 *               - address
 *               - phone_number
 *     responses:
 *       200:
 *         description: "Stuff2 upserted successfully"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 innerData:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     first_name:
 *                       type: string
 *                     address:
 *                       type: string
 *                     phone_number:
 *                       type: string
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuff2.put("/updateStuff2/:id", validateSchema(updateStuffValidationSchema), upsertStuff2);

/**
 * @swagger
 * /stuff2/getStuff2ById/{id}:
 *   get:
 *     summary: "Get a Stuff2 by ID"
 *     tags: [Stuff2]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the Stuff2 to retrieve"
 *     responses:
 *       200:
 *         description: "Stuff2 retrieved successfully"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 stuff2:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     first_name:
 *                       type: string
 *                     address:
 *                       type: string
 *                     phone_number:
 *                       type: string
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuff2.get("/getStuff2ById/:id", getStuff2ById);

/**
 * @swagger
 * /stuff2/deleteStuff2/{id}:
 *   delete:
 *     summary: "Delete a Stuff2 by ID"
 *     tags: [Stuff2]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the Stuff2 to delete"
 *     responses:
 *       200:
 *         description: "Stuff2 deleted successfully"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 deletedStuff2:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     first_name:
 *                       type: string
 *                     address:
 *                       type: string
 *                     phone_number:
 *                       type: string
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
stuff2.delete("/deleteStuff2/:id", deleteStuff2);

module.exports = {
    stuff2,
};
