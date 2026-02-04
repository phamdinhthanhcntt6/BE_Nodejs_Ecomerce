"use strict";

const mongose = require("mongoose");
const os = require("os");
const process = require("process");
const SECONDS = 5000; //Monitor every 5 seconds

const countConnection = () => {
  const numConnection = mongose.connections.length;
  console.log(`Number of connections: ${numConnection}`);
};

const checkOverload = () => {
  setInterval(() => {
    const numConnection = mongose.connections.length;
    const numCores = os.cpus().length;
    const memoryUsage = process.memoryUsage().rss;

    const maxConnection = numCores * 5;

    console.log("Active connection: ", numConnection);
    console.log("Memory usage: ", memoryUsage / 1024 / 1024, "MB");

    if (numConnection > maxConnection) {
      console.log(`Connection overload`);
    }

    if (memoryUsage > 500 * 1024 * 1024) {
      console.log(`Memory overload`);
    }
  }, SECONDS);
};

module.exports = {
  countConnection,
  checkOverload,
};
