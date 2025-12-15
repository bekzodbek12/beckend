const { Router } = require("express");
const { 
    group6Register,
    getGroup6,
    upsertGroup6,
    getGroup6ById, 
    deleteGroup6 
} = require("../controllers/group6Controller");

const group6 = Router();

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
 *   - name: Group6
 *     description: Group6 API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Group6:
 *       type: object
 *       properties:
 *         group_name:
 *           type: string
 *           example: "Beginner A1"
 *         lesson_start_time:
 *           type: string
 *           example: "14:00"
 *         lesson_continuous:
 *           type: string
 *           example: "90 minutes"
 *         lesson_week_day:
 *           type: string
 *           example: "Monday, Wednesday, Friday"
 *         group_stage_idint:
 *           type: string
 *           example: 2
 *         room_number:
 *           type: string
 *           example: "302B"
 *         room_floor:
 *           type: string
 *           example: 3
 *         branch_id:
 *           type: integer
 *           example: 1
 *         lessons_quant:
 *           type: string
 *           example: 24
 *         is_active:
 *           type: boolean
 *           example: true
 */

const {
  registerValidationSchema,
  updateGroupSchema
} = require("../validation/group6Validation");

/**
 * @swagger
 * /group6/group6Register:
 *   post:
 *     summary: Create a new Group6 record
 *     tags: [Group6]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Group6'
 *     responses:
 *       201:
 *         description: Group6 created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
group6.post("/group6Register", validateSchema(registerValidationSchema), group6Register);

/**
 * @swagger
 * /group6/getGroup6:
 *   get:
 *     summary: Get all Group6 records
 *     tags: [Group6]
 *     responses:
 *       200:
 *         description: List of Group6 records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Group6'
 *       500:
 *         description: Internal server error
 */
group6.get("/getGroup6", getGroup6);

/**
 * @swagger
 * /group6/updateGroup6/{id}:
 *   put:
 *     summary: Update or insert a Group6 record by ID
 *     tags: [Group6]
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
 *             $ref: '#/components/schemas/Group6'
 *     responses:
 *       200:
 *         description: Group6 updated successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
group6.put("/updateGroup6/:id", validateSchema(updateGroupSchema), upsertGroup6);

/**
 * @swagger
 * /group6/getGroup6ById/{id}:
 *   get:
 *     summary: Get Group6 record by ID
 *     tags: [Group6]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Group6 record found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Group6'
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal server error
 */
group6.get("/getGroup6ById/:id", getGroup6ById);

/**
 * @swagger
 * /group6/deleteGroup6/{id}:
 *   delete:
 *     summary: Delete Group6 by ID
 *     tags: [Group6]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Group6 deleted successfully
 *       404:
 *         description: Record not found
 *       500:
 *         description: Internal server error
 */
group6.delete("/deleteGroup6/:id", deleteGroup6);

module.exports = {
  group6,
};
