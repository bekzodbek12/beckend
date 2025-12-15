const { Router } = require("express");
const { 
    lid11Register,
    getLid11,
    upsertLid11,
    getLid11ById, 
    deleteLid11 
} = require("../controllers/lid11Controller");

const {
    lidCreateSchema,
    lidUpdateSchema
} = require("../validation/lid11Validation");

const lid11 = Router();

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
 *   - name: Lid11
 *     description: Lid11 API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Lid11:
 *       type: object
 *       properties:
 *         first_name:
 *           type: string
 *           example: "Ali"
 *         last_name:
 *           type: string
 *           example: "Valiyev"
 *         phone_number:
 *           type: string
 *           example: "+998901234567"
 *         lid_stage_id:
 *           type: string
 *           example: 3
 *         test_date:
 *           type: string
 *           format: date
 *           example: "2025-01-15"
 *         trial_lesson_date:
 *           type: string
 *           example: 20250120
 *         trial_lesson_time:
 *           type: string
 *           example: "14:00"
 *         trial_lesson_group_id:
 *           type: string
 *           example: 5
 *         lid_status_id:
 *           type: string
 *           example: 2
 *         cancel_reson_id:
 *           type: string
 *           example: 1
 */

/**
 * @swagger
 * /lid11/lid11Register:
 *   post:
 *     summary: Create a new Lid11 record
 *     tags: [Lid11]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Lid11'
 *     responses:
 *       201:
 *         description: Lid11 created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
lid11.post("/lid11Register", validateSchema(lidCreateSchema), lid11Register);

/**
 * @swagger
 * /lid11/getLid11:
 *   get:
 *     summary: Get all Lid11 records
 *     tags: [Lid11]
 *     responses:
 *       200:
 *         description: List of Lid11 records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Lid11'
 *       500:
 *         description: Internal server error
 */
lid11.get("/getLid11", getLid11);

/**
 * @swagger
 * /lid11/updateLid11/{id}:
 *   put:
 *     summary: Update or insert a Lid11 by ID
 *     tags: [Lid11]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Lid11'
 *     responses:
 *       200:
 *         description: Lid11 updated successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
lid11.put("/updateLid11/:id", validateSchema(lidUpdateSchema), upsertLid11);

// /**
//  * @swagger
//  * /lid11/getLid11ById/{id}:
//  *   get:
//  *     summary: Get a Lid11 record by ID
//  *     tags: [Lid11]
//  *     parameters:
//  *         in: path
//  *       - name: id
//  *         required: true
//  *         schema:
//  *           type: string
//  *     responses:
//  *       200:
//  *         description: Lid11 record found
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/Lid11'
//  *       404:
//  *         description: Lid11 not found
//  *       500:
//  *         description: Internal server error
//  */

/**
 * @swagger
 * /lid11/getLid11ById/{id}:
 *   get:
 *     summary: Get a Stage4 by ID
 *     tags: [Lid11]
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

lid11.get("/getLid11ById/:id", getLid11ById);

/**
 * @swagger
 * /lid11/deleteLid11/{id}:
 *   delete:
 *     summary: Delete a Lid11 record by ID
 *     tags: [Lid11]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lid11 deleted successfully
 *       404:
 *         description: Lid11 not found
 *       500:
 *         description: Internal server error
 */
lid11.delete("/deleteLid11/:id", deleteLid11);

module.exports = {
    lid11,
};
