const { PrismaClient } = require("../../generate/prisma");

const { PrismaMariaDb } = require("@prisma/adapter-mariadb");

const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST, // your database host
  port: process.env.DB_PORT, // your PORT
  user: process.env.DB_USER, // your database username
  password: process.env.DB_PASSWORD, // your database password
  database: process.env.DB_DATABASE, // optional, your database name
});
console.log(process.env.DB_NAME);
const prisma = new PrismaClient({ adapter });

module.exports = prisma;
