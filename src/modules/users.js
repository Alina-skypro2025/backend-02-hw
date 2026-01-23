const fs = require("fs/promises");
const path = require("path");

async function getUsers() {
    const filePath = path.join(__dirname, "..", "data", "users.json");
    const data = await fs.readFile(filePath, "utf-8");
    return data;
}

module.exports = { getUsers };
