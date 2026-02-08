"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkOverload = exports.countConnection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const os_1 = __importDefault(require("os"));
const process_1 = __importDefault(require("process"));
const SECONDS = 5000; //Monitor every 5 seconds
const countConnection = () => {
    const numConnection = mongoose_1.default.connections.length;
    console.log(`Number of connections: ${numConnection}`);
};
exports.countConnection = countConnection;
const checkOverload = () => {
    setInterval(() => {
        const numConnection = mongoose_1.default.connections.length;
        const numCores = os_1.default.cpus().length;
        const memoryUsage = process_1.default.memoryUsage().rss;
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
exports.checkOverload = checkOverload;
