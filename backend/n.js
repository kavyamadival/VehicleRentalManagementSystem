const bcrypt = require("bcryptjs");
const newHash = bcrypt.hashSync("kavya", 10);
console.log("New hash:", newHash);  // Copy this output