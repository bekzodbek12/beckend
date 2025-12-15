const { Router } = require("express");
const {
    students12Register,
    getStudents12,
    upsertStudents12,
    getStudents12ById,
    deleteStudents12
} = require("../controllers/students12Controller");

const students12 = Router();

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};

const {
    studentCreateValidation,
    studentUpdateValidation
} = require("../validation/students12Validation");

/**
 * @swagger
 * /students12/students12Register:
 *   post:
 *     summary: "Register a new Students12"
 *     tags: [Students12]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 description: "First name of the student"
 *               last_name:
 *                 type: string
 *                 description: "Last name of the student"
 *               age:
 *                 type: integer
 *                 description: "Age of the student"
 *               grade:
 *                 type: string
 *                 description: "Grade of the student"
 *             required:
 *               - first_name
 *               - last_name
 *               - age
 *               - grade
 *     responses:
 *       201:
 *         description: "Students12 registered successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
students12.post("/students12Register", validateSchema(studentCreateValidation), students12Register);

/**
 * @swagger
 * /students12/getStudents12:
 *   get:
 *     summary: "Get all Students12"
 *     tags: [Students12]
 *     responses:
 *       200:
 *         description: "List of all Students12"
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
 *                       _id:
 *                         type: string
 *                       first_name:
 *                         type: string
 *                       last_name:
 *                         type: string
 *                       age:
 *                         type: integer
 *                       grade:
 *                         type: string
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
students12.get("/getStudents12", getStudents12);

/**
 * @swagger
 * /students12/updateStudents12/{id}:
 *   put:
 *     summary: "Update or insert a Students12 by ID"
 *     tags: [Students12]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the Students12 to update or insert"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 description: "First name of the student"
 *               last_name: 
 *                 type: string
 *                 description: "Last name of the student"
 *               age:
 *                 type: integer
 *                 description: "Age of the student"
 *               grade:
 *                 type: string
 *                 description: "Grade of the student"
 *             required:
 *               - first_name
 *               - last_name
 *               - age
 *               - grade
 *     responses:
 *       200:
 *         description: "Students12 updated or created successfully"
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
students12.put("/updateStudents12/:id", validateSchema(studentUpdateValidation), upsertStudents12);

/**
 * @swagger
 * /students12/getStudents12ById/{id}:
 *   get:
 *     summary: "Get a Students12 by ID"
 *     tags: [Students12]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the Students12 to retrieve"
 *     responses:
 *       200:
 *         description: "Students12 retrieved successfully"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 students12:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     first_name:
 *                       type: string
 *                     last_name:
 *                       type: string
 *                     age:
 *                       type: integer
 *                     grade:
 *                       type: string
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
students12.get("/getStudents12ById/:id", getStudents12ById);

/**
 * @swagger
 * /students12/deleteStudents12/{id}:
 *   delete:
 *     summary: "Delete a Students12 by ID"
 *     tags: [Students12]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: "ID of the Students12 to delete"
 *     responses:
 *       200:
 *         description: "Students12 deleted successfully"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 deletedStudents12:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     first_name:
 *                       type: string
 *                     last_name:
 *                       type: string
 *                     age:
 *                       type: integer
 *                     grade:
 *                       type: string
 *       400:
 *         description: "Bad Request"
 *       500:
 *         description: "Server Error"
 */
students12.delete("/deleteStudents12/:id", deleteStudents12);

module.exports = {
    students12
};
