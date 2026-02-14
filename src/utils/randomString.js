const crypto = require("node:crypto");

function randomString() {
  return crypto.randomBytes(size).toString("hex");
}
module.exports = randomString;
