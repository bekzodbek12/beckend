const { Router } = require("express");
const { 
    lesson8Register,
    getLesson8,
    upsertLesson8,
    getLesson8ById, 
    deleteLesson8 
} = require("../controllers/lesson8Controller");

const lesson8 = Router();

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
 *   - name: Lesson8
 *     description: Lesson8 API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Lesson8:
 *       type: object
 *       properties:
 *         lesson_theme:
 *           type: string
 *           example: "Introduction to Algebra"
 *         lesson_number:
 *           type: string
 *           example: 5
 *         group_id:
 *           type: integer
 *           example: 3
 *         lesson_date:
 *           type: string
 *           format: date
 *           example: "2025-02-10"
 */

const {
    registerValidationSchemaLesson,
    updateValidationSchemaLesson
} = require("../validation/lesson8Validation");

/**
 * @swagger
 * /lesson8/lesson8Register:
 *   post:
 *     summary: Create a new Lesson8 record
 *     tags: [Lesson8]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Lesson8'
 *     responses:
 *       201:
 *         description: Lesson8 created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
lesson8.post("/lesson8Register", validateSchema(registerValidationSchemaLesson), lesson8Register);

/**
 * @swagger
 * /lesson8/getLesson8:
 *   get:
 *     summary: Get all Lesson8 records
 *     tags: [Lesson8]
 *     responses:
 *       200:
 *         description: List of Lesson8 records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Lesson8'
 *       500:
 *         description: Internal server error
 */
lesson8.get("/getLesson8", getLesson8);

/**
 * @swagger
 * /lesson8/updateLesson8/{id}:
 *   put:
 *     summary: Update or insert Lesson8 by ID
 *     tags: [Lesson8]
 *     parameters:
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Lesson8'
 *     responses:
 *       200:
 *         description: Lesson8 updated successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
lesson8.put("/updateLesson8/:id", validateSchema(updateValidationSchemaLesson), upsertLesson8);

/**
 * @swagger
 * /lesson8/getLesson8ById/{id}:
 *   get:
 *     summary: Get Lesson8 by ID
 *     tags: [Lesson8]
 *     parameters:
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lesson8 found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lesson8'
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal server error
 */
lesson8.get("/getLesson8ById/:id", getLesson8ById);

/**
 * @swagger
 * /lesson8/deleteLesson8/{id}:
 *   delete:
 *     summary: Delete Lesson8 by ID
 *     tags: [Lesson8]
 *     parameters:
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted successfully
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal server error
 */
lesson8.delete("/deleteLesson8/:id", deleteLesson8);

module.exports = {
    lesson8,
};
