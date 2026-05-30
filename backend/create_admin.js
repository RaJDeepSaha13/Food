const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/foodapp");
    console.log("Connected to MongoDB");

    const adminEmail = "admin@foodbank.com";
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log("Admin already exists");
    } else {
      const admin = new User({
        name: "Platform Admin",
        email: adminEmail,
        password: "admin123", // Will be hashed by pre-save hook
        role: "Admin",
        organization: "EcoShare Central"
      });
      await admin.save();
      console.log("Default admin created: admin@foodbank.com / admin123");
    }
    process.exit(0);
  } catch (err) {
    console.error("Error creating admin:", err);
    process.exit(1);
  }
};

createAdmin();
