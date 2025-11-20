const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
async function main() {
  console.log(
    "DB (via Prisma) file:",
    process.env.DATABASE_URL || "(env not set)"
  );
  const count = await prisma.producto.count();
  console.log("productos count:", count);
  const first = await prisma.producto.findFirst();
  console.log("first producto:", first);
}
main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
