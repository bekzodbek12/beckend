const { Router } = require("express");
const {
    studentLesson14Register,
    getStudentLesson14,
    upsertStudentLesson14,
    getStudentLesson14ById,
    deleteStudentLesson14
} = require("../controllers/studentLesson14Controller");

const studentLesson14 = Router();

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};

const {
    StudentLessonValidation,
    StudentLessonValidationUpdate
} = require("../validation/studetnLesson14Validation");

/**
 * @swagger
 * /studentLesson14/studentLesson14Register:
 *   post:
 *     summary: "Register a new StudentLesson14"
 *     tags: [StudentLesson14]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_name:
 *                 type: string
 *                 description: "Name of the student"
 *               lesson_title:
 *                 type: string
 *                 description: "Title of the lesson"
 *               completion_date:
 *                 type: string
 *                 format: date
 *                 description: "Date of lesson completion"
 *             required:
 *               - student_name
 *               - lesson_title
 *               - completion_date
 *     responses:
 *       201:
 *         description: "StudentLesson14 registered successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Internal Server Error"
 */
studentLesson14.post("/studentLesson14Register", validateSchema(StudentLessonValidation), studentLesson14Register);

/**
 * @swagger
 * /studentLesson14/getStudentLesson14:
 *   get:
 *     summary: "Get all StudentLesson14 records"
 *     tags: [StudentLesson14]
 *     responses:
 *       200:
 *         description: "List of all StudentLesson14 records"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       student_name:
 *                         type: string
 *                       lesson_title:
 *                         type: string
 *                       completion_date:
 *                         type: string
 *                         format: date
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Internal Server Error"
 */
studentLesson14.get("/getStudentLesson14", getStudentLesson14);

/**
 * @swagger
 * /studentLesson14/updateStudentLesson14/{id}:
 *   put:
 *     summary: "Update or insert a StudentLesson14 record by ID"
 *     tags: [StudentLesson14]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the StudentLesson14 record"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_name:
 *                 type: string
 *               lesson_title:
 *                 type: string
 *               completion_date:
 *                 type: string
 *                 format: date
 *             required:
 *               - student_name
 *               - lesson_title
 *               - completion_date
 *     responses:
 *       200:
 *         description: "StudentLesson14 record updated or created successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Internal Server Error"
 */
studentLesson14.put("/updateStudentLesson14/:id", validateSchema(StudentLessonValidationUpdate), upsertStudentLesson14);

/**
 * @swagger
 * /studentLesson14/getStudentLesson14ById/{id}:
 *   get:
 *     summary: "Get a StudentLesson14 record by ID"
 *     tags: [StudentLesson14]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the StudentLesson14 record"
 *     responses:
 *       200:
 *         description: "StudentLesson14 record retrieved successfully"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 studentLesson14:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     student_name:
 *                       type: string
 *                     lesson_title:
 *                       type: string
 *                     completion_date:
 *                       type: string
 *                       format: date
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Internal Server Error"
 */
studentLesson14.get("/getStudentLesson14ById/:id", getStudentLesson14ById);

/**
 * @swagger
 * /studentLesson14/deleteStudentLesson14/{id}:
 *   delete:
 *     summary: "Delete a StudentLesson14 record by ID"
 *     tags: [StudentLesson14]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the StudentLesson14 record"
 *     responses:
 *       200:
 *         description: "StudentLesson14 record deleted successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Internal Server Error"
 */
studentLesson14.delete("/deleteStudentLesson14/:id", deleteStudentLesson14);

module.exports = {
    studentLesson14
};
