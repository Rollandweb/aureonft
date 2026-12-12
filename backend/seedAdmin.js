// Run once from the backend folder:  node seedAdmin.js
// Creates an admin account (or promotes an existing account to admin).

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline/promises");
const User = require("./models/User");

(async () => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    const name = (await rl.question("Admin name: ")).trim();
    const email = (await rl.question("Admin email: ")).trim().toLowerCase();
    const password = await rl.question("Admin password (min 8 characters): ");
    rl.close();

    if (!name || !email || password.length < 8) {
        console.error("Name, email and a password of at least 8 characters are required.");
        process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);

    const hash = await bcrypt.hash(password, 12);
    const existing = await User.findOne({ email });

    if (existing) {
        existing.role = "admin";
        existing.password = hash;
        await existing.save();
        console.log(`Updated ${email}: now an admin with the new password.`);
    } else {
        await User.create({ name, email, password: hash, role: "admin" });
        console.log(`Admin created: ${email}`);
    }

    await mongoose.disconnect();
})().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
