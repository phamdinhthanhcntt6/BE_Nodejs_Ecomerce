"use strict";

const mongoose = require("mongoose");

const connectString = `mongodb+srv://thanhdev236_db_user:LjWJool23Z49ICKt@clusterthanh.pv64hqz.mongodb.net/?appName=ClusterThanh`;

mongoose
  .connect(connectString)
  .then((_) => {
    console.log("Connected!");
  })
  .catch((err) => {
    console.log("Failed to connect to MongoDB", err);
  });

module.exports = mongoose;
