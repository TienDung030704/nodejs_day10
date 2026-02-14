require("dotenv").config();
require("./polyfill");
require("module-alias/register");

const express = require("express");
const cors = require("cors");

const responseHandle = require("./src/middlewares/responseHandle");
const rootRouter = require("./src/routes");
const ErrorHandle = require("./src/middlewares/errorHandle");
const notFoundHandle = require("./src/middlewares/notFoundHandle");

const app = express();
const port = 3000;

//Middleware
app.use(cors());
app.use(express.json());
app.use(responseHandle);

//Router
app.use("/api", rootRouter);

// Error Handle
app.use(ErrorHandle);
app.use(notFoundHandle);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
