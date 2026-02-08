import mongoose from "mongoose";
import { countConnection } from "../helpers/check.connect";

const connectString: string = `mongodb+srv://thanhdev236_db_user:LjWJool23Z49ICKt@clusterthanh.pv64hqz.mongodb.net/?appName=ClusterThanh`;

class Database {
  private static instance: Database;

  constructor() {
    this.connect();
  }

  connect(type: string = "mongodb"): void {
    if (1 === 1) {
      mongoose.set("debug", true);
      mongoose.set("debug", { color: true });
    }

    mongoose
      .connect(connectString)
      .then((_) => {
        console.log("Connected to Mongodb Success");
        countConnection();
      })
      .catch((err) => {
        console.log("Error Connect!", err);
      });
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }
}

const instance: Database = Database.getInstance();

export default instance;
