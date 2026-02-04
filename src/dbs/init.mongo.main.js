"use strict";

const mongoose = require("mongoose");
const { countConnection } = require("../helpers/check.connect");

const connectString = `mongodb+srv://thanhdev236_db_user:LjWJool23Z49ICKt@clusterthanh.pv64hqz.mongodb.net/?appName=ClusterThanh`;

class Database {
  constructor() {
    this.connect();
  }

  connect(type = "mongodb") {
    if (1 === 1) {
      mongoose.set("debug", true);
      mongoose.set("debug", true, { color: true });
    }
    mongoose
      .connect(connectString)
      .then((_) => {
        console.log("Connected!", countConnection());
      })
      .catch((err) => {
        console.log("Failed to connect to MongoDB", err);
      });
  }

  static getInstance() {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }
}

const instance = Database.getInstance();

module.exports = instance;
