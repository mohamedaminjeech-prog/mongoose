const mongoose = require("mongoose");
const dns = require("dns");

// Force Node.js to use public DNS servers for resolving SRV records
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("connectDB success");
  } catch (error) {
    console.log("connectDB is:", error);
  }
};

module.exports = connectDB;
