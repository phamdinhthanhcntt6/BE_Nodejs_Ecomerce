"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectString = `mongodb+srv://thanhdev236_db_user:LjWJool23Z49ICKt@clusterthanh.pv64hqz.mongodb.net/?appName=ClusterThanh`;
mongoose_1.default
    .connect(connectString)
    .then((_) => {
    console.log("Connected to Mongodb Success");
})
    .catch((err) => {
    console.log("Error Connect!", err);
});
exports.default = mongoose_1.default;
