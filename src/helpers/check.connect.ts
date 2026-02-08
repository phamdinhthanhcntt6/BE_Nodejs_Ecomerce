import mongoose from "mongoose";
import os from "os";
import process from "process";

const SECONDS = 5000; //Monitor every 5 seconds

export const countConnection = (): void => {
  const numConnection = mongoose.connections.length;
  console.log(`Number of connections: ${numConnection}`);
};

export const checkOverload = (): void => {
  setInterval(() => {
    const numConnection = mongoose.connections.length;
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
