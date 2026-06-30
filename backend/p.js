const bcrypt = require("bcryptjs");

async function generateHashedPassword() {
    const password = "kavya123";  // 🔹 Change this to your actual password
    const saltRounds = 10;
    
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log("$2b$10$dtFW8nc5BU3sUMMQCTurQ.UGX2UiF0sxbWXgaptwSvkkVSUtqwecq", hashedPassword);
}

generateHashedPassword();
