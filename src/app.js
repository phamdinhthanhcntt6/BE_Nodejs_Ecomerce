require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const compression = require("compression");
const app = express();

//init midleware

app.use(morgan("dev"));
app.use(helmet());
app.use(compression());

//init database
require("./dbs/init.mongo.main");
const { checkOverload } = require("./helpers/check.connect");
checkOverload();
//init routers
app.get("/", (req, res) => {
  res.send("Hello World!");
});

//handling error

module.exports = app;
