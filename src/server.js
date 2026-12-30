require("dotenv").config();

if (!process.env.DATABASE_URL || !process.env.JWT_SECRET) {
  console.error("Please configure DATABASE_URL and JWT_SECRET in .env");
  process.exit(1);
}

const app = require("./app");
const prisma = require("./prisma");
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

process.on("SIGINT", async () => {
  server.close();
  await prisma.$disconnect();
  process.exit(0);
});
