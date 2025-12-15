const { Router } = require("express");
const { 
    stage4Register,
    getStage4,
    upsertStage4,
    getStage4ById, 
    deleteStage4 
} = require("../controllers/stage4Controller");

const { stageValidationSchema, stageValidationSchemas } = require("../validation/stage4Validation");

const stage4 = Router();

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
 *   - name: Stage4
 *     description: Stage4 management
 */

/**
 * @swagger
 * /stage4/stage4Register:
 *   post:
 *     summary: Register a new Stage4
 *     tags: [Stage4]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               stage_name:
 *                 type: string
 *                 description: Name of the stage
 *     responses:
 *       201:
 *         description: Stage4 registered successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
stage4.post("/stage4Register", validateSchema(stageValidationSchema), stage4Register);


/**
 * @swagger
 * /stage4/getStage4:
 *   get:
 *     summary: Get all Stage4
 *     tags: [Stage4]
 *     responses:
 *       200:
 *         description: List of all Stage4
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *       500:
 *         description: Internal Server Error
 */
stage4.get("/getStage4", getStage4);


/**
 * @swagger
 * /stage4/updateStage4/{id}:
 *   put:
 *     summary: Upsert a Stage4 by ID
 *     tags: [Stage4]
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
 *             type: object
 *             required:
 *               -name
 *             properties:
 *                name:
 *                 type: string
 *                 description: Name of the stage
 *     responses:
 *       201:
 *         description: Stage4 upserted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
stage4.put("/updateStage4/:id", validateSchema(stageValidationSchemas), upsertStage4);


/**
 * @swagger
 * /stage4/getStage4ById/{id}:
 *   get:
 *     summary: Get a Stage4 by ID
 *     tags: [Stage4]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Stage4 data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 name:
 *                   type: string
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
stage4.get("/getStage4ById/:id", getStage4ById);


/**
 * @swagger
 * /stage4/deleteStage4/{id}:
 *   delete:
 *     summary: Delete a Stage4 by ID
 *     tags: [Stage4]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Stage4 deleted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
stage4.delete("/deleteStage4/:id", deleteStage4);

module.exports = { stage4 };
