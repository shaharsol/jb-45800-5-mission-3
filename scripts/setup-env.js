const fs = require("fs");
const path = require("path");

const backendDir = path.join(__dirname, "..", "Backend");
const envPath = path.join(backendDir, ".env");
const examplePath = path.join(backendDir, ".env.example");

if (!fs.existsSync(envPath) && fs.existsSync(examplePath)) {
    fs.copyFileSync(examplePath, envPath);
    console.log("Created Backend/.env from Backend/.env.example");
}
