const { Router } = require("express");
const { 
    groupStuff7Register,
    getGroupStuff7,
    upsertGroupStuff7,
    getGroupStuff7ById, 
    deleteGroupStuff7 
} = require("../controllers/group_stuff7Controller");

const groupStuff7 = Router();

const validateSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
      return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  validateGroups_Stuff,
  validateGroups_StuffUpdate
} = require("../validation/group_Stuff7Validation");

/**
 * @swagger
 * tags:
 *   - name: GroupStuff7
 *     description: GroupStuff7 API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     GroupStuff7:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         group_id:
 *           type: integer
 *           example: 3
 *         stuff_id:
 *           type: string
 *           example: 12
 */

 /**
 * @swagger
 * /groupStuff7/groupStuff7Register:
 *   post:
 *     summary: Create a new GroupStuff7 record
 *     tags: [GroupStuff7]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GroupStuff7'
 *     responses:
 *       201:
 *         description: GroupStuff7 created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
groupStuff7.post("/groupStuff7Register", validateSchema(validateGroups_Stuff), groupStuff7Register);

/**
 * @swagger
 * /groupStuff7/getGroupStuff7:
 *   get:
 *     summary: Get all GroupStuff7 records
 *     tags: [GroupStuff7]
 *     responses:
 *       200:
 *         description: List of GroupStuff7 records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/GroupStuff7'
 *       500:
 *         description: Internal server error
 */
groupStuff7.get("/getGroupStuff7", getGroupStuff7);

/**
 * @swagger
 * /groupStuff7/updateGroupStuff7/{id}:
 *   put:
 *     summary: Update or insert a GroupStuff7 record by ID
 *     tags: [GroupStuff7]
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
 *             $ref: '#/components/schemas/GroupStuff7'
 *     responses:
 *       200:
 *         description: GroupStuff7 updated successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
groupStuff7.put("/updateGroupStuff7/:id", validateSchema(validateGroups_StuffUpdate), upsertGroupStuff7);

/**
 * @swagger
 * /groupStuff7/getGroupStuff7ById/{id}:
 *   get:
 *     summary: Get GroupStuff7 record by ID
 *     tags: [GroupStuff7]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: GroupStuff7 record found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GroupStuff7'
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal server error
 */
groupStuff7.get("/getGroupStuff7ById/:id", getGroupStuff7ById);

/**
 * @swagger
 * /groupStuff7/deleteGroupStuff7/{id}:
 *   delete:
 *     summary: Delete GroupStuff7 by ID
 *     tags: [GroupStuff7]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: GroupStuff7 deleted successfully
 *       404:
 *         description: Record not found
 *       500:
 *         description: Internal server error
 */
groupStuff7.delete("/deleteGroupStuff7/:id", deleteGroupStuff7);

module.exports = {
  groupStuff7,
};
