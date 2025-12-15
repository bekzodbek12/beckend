const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { connect } = require("mongoose");

const app = express();

app.use(express.json());
app.use(cors());

async function ConnectToDB() {
  try {
    await connect(process.env.MONGODB_URL);
    console.log("MongoDB ulandi");
  } catch (error) {
    console.error("MongoDB ulanmadi:", error.message);
  }
}
ConnectToDB();

const { role1 } = require("./routes/role1Route");
app.use("/role1", role1);

const { stuff2 } = require("./routes/stuff2Route");
app.use("/stuff2", stuff2);

const { stuffRole3 } = require("./routes/stuffRole3Route");
app.use("/stuffRole3", stuffRole3);

const { stage4 } = require("./routes/stage4Route");
app.use("/stage4", stage4);

const { branch5 } = require("./routes/branch5Route");
app.use("/branch5", branch5);

const { group6 } = require("./routes/group6Route");
app.use("/group6", group6);

const { groupStuff7 } = require("./routes/group_stuff7Route");
app.use("/groupStuff7", groupStuff7);

const { lesson8 } = require("./routes/lesson8Route");
app.use("/lesson8", lesson8);

const { status9 } = require("./routes/status9Route");
app.use("/status9", status9);

const { reason10 } = require("./routes/reason10Route");
app.use("/reason10", reason10);

const { lid11 } = require("./routes/lid11Route");
app.use("/lid11", lid11);

const { students12 } = require("./routes/students12Route");
app.use("/students12", students12);

const { studentGroup13 } = require("./routes/studentGroup13Route");
app.use("/studentGroup13", studentGroup13);

const { studentLesson14 } = require("./routes/studentLesson14Route");
app.use("/studentLesson14", studentLesson14);

const { payment15 } = require("./routes/payment15Route");
app.use("/payment15", payment15);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("server is listening http://localhost:" + PORT);
});

const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Express API with Swagger",
      version: "1.0.0",
      description: "API documentation using Swagger",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
