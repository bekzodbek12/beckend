const { Router } = require("express");
const { 
    studentGroup13Register,
    getStudentGroup13,
    upsertStudentGroup13,
    getStudentGroup13ById, 
    deleteStudentGroup13 
} = require("../controllers/student_group13Controller");

const studentGroup13 = Router();

const validateSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
      return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  studentGroupValidationSchema,
  studentGroupValidationUpdate
} = require("../validation/studentGroup13Validation");


/**
 * @swagger
 * tags:
 *   name: StudentGroup13
 *   description: Student group management
 */

/**
 * @swagger
 * /studentGroup13/studentGroup13Register:
 *   post:
 *     summary: Register a new StudentGroup13
 *     tags: [StudentGroup13]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - group_name
 *               - members_count
 *             properties:
 *               group_name:
 *                 type: string
 *                 description: Name of the student group
 *               members_count:
 *                 type: integer
 *                 description: Number of members in the group
 *     responses:
 *       201:
 *         description: StudentGroup13 registered successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
studentGroup13.post(
  "/studentGroup13Register",
  validateSchema(studentGroupValidationSchema),
  studentGroup13Register
);


/**
 * @swagger
 * /studentGroup13/getStudentGroup13:
 *   get:
 *     summary: Get all StudentGroup13
 *     tags: [StudentGroup13]
 *     responses:
 *       200:
 *         description: List of all StudentGroup13
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   group_name:
 *                     type: string
 *                   members_count:
 *                     type: integer
 *       500:
 *         description: Internal Server Error
 */
studentGroup13.get("/getStudentGroup13", getStudentGroup13);


/**
 * @swagger
 * /studentGroup13/updateStudentGroup13/{id}:
 *   put:
 *     summary: Update or insert a StudentGroup13 by ID
 *     tags: [StudentGroup13]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the StudentGroup13
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               group_name:
 *                 type: string
 *               members_count:
 *                 type: integer
 *     responses:
 *       200:
 *         description: StudentGroup13 updated or inserted successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
studentGroup13.put(
  "/updateStudentGroup13/:id",
  validateSchema(studentGroupValidationUpdate),
  upsertStudentGroup13
);


/**
 * @swagger
 * /studentGroup13/getStudentGroup13ById/{id}:
 *   get:
 *     summary: Get a StudentGroup13 by ID
 *     tags: [StudentGroup13]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the StudentGroup13 to retrieve
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: StudentGroup13 retrieved successfully
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal Server Error
 */
studentGroup13.get("/getStudentGroup13ById/:id", getStudentGroup13ById);


/**
 * @swagger
 * /studentGroup13/deleteStudentGroup13/{id}:
 *   delete:
 *     summary: Delete a StudentGroup13 by ID
 *     tags: [StudentGroup13]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the StudentGroup13 to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: StudentGroup13 deleted successfully
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal Server Error
 */
studentGroup13.delete("/deleteStudentGroup13/:id", deleteStudentGroup13);


module.exports = {
  studentGroup13,
};
