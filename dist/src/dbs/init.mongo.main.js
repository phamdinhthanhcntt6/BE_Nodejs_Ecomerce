"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const check_connect_1 = require("../helpers/check.connect");
const connectString = `mongodb+srv://thanhdev236_db_user:LjWJool23Z49ICKt@clusterthanh.pv64hqz.mongodb.net/?appName=ClusterThanh`;
class Database {
    constructor() {
        this.connect();
    }
    connect(type = "mongodb") {
        if (1 === 1) {
            mongoose_1.default.set("debug", true);
            mongoose_1.default.set("debug", { color: true });
        }
        mongoose_1.default
            .connect(connectString)
            .then((_) => {
            console.log("Connected to Mongodb Success");
            (0, check_connect_1.countConnection)();
        })
            .catch((err) => {
            console.log("Error Connect!", err);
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
exports.default = instance;
