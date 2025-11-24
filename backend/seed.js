import mongoose from "mongoose";
import dotenv from "dotenv";
import House from "./models/House.js";
import fs from "fs";

dotenv.config();

const seed = async () => {
  try {
    // Load JSON manually using fs
    const rawData = fs.readFileSync("./data/dummyData150.json");
    const dummyData = JSON.parse(rawData);

    // Connect MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Remove older entries
    await House.deleteMany({});
    console.log("Old data cleared");

    // Insert dummy data
    await House.insertMany(dummyData);
    console.log("Dummy data inserted successfully");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding:", error);
    process.exit(1);
  }
};

seed();
