import { PrismaClient } from "../generated/prisma";

export const prisma = new PrismaClient();

export async function connet() {
  await prisma.$connect();
}

connet();

export default connet;
