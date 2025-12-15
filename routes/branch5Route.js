const { Router } = require("express");
const { 
    branch5Register,
    getBranch5,
    upsertBranch5,
    getBranch5ById, 
    deleteBranch5 
} = require("../controllers/branch5Controller");

const branch5 = Router();

const validateSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
      return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  registerValidationSchema
} = require("../validation/branch5Validation");

/**
 * @swagger
 * tags:
 *   - name: Branch5
 *     description: Branch5 API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Branch5:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Central Branch"
 *         address:
 *           type: string
 *           example: "123 Main Street, Tashkent"
 *         call_number:
 *           type: string
 *           example: "+998900001122"
 */

/**
 * @swagger
 * /branch5/branch5Register:
 *   post:
 *     summary: Create a new Branch5 record
 *     tags: [Branch5]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Branch5'
 *     responses:
 *       201:
 *         description: Branch5 created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
branch5.post("/branch5Register", validateSchema(registerValidationSchema), branch5Register);

/**
 * @swagger
 * /branch5/getBranch5:
 *   get:
 *     summary: Get all Branch5 records
 *     tags: [Branch5]
 *     responses:
 *       200:
 *         description: List of Branch5 records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Branch5'
 *       500:
 *         description: Internal server error
 */
branch5.get("/getBranch5", getBranch5);

/**
 * @swagger
 * /branch5/updateBranch5/{id}:
 *   put:
 *     summary: Update or insert a Branch5 record by ID
 *     tags: [Branch5]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: array
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Branch5'
 *     responses:
 *       200:
 *         description: Branch5 updated successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
branch5.put("/updateBranch5/:id", validateSchema(registerValidationSchema), upsertBranch5);

/**
 * @swagger
 * /branch5/getBranch5ById/{id}:
 *   get:
 *     summary: Get Branch5 record by ID
 *     tags: [Branch5]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Branch5 record found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Branch5'
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal server error
 */
branch5.get("/getBranch5ById/:id", getBranch5ById);

/**
 * @swagger
 * /branch5/deleteBranch5/{id}:
 *   delete:
 *     summary: Delete Branch5 by ID
 *     tags: [Branch5]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Branch5 deleted successfully
 *       404:
 *         description: Record not found
 *       500:
 *         description: Internal server error
 */
branch5.delete("/deleteBranch5/:id", deleteBranch5);

module.exports = {
  branch5,
};

