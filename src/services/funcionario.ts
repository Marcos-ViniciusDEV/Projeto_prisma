import { PrismaClient } from "../generated/prisma";
const prisma = new PrismaClient();

export const listandoFuncionario = async () => {
  return await prisma.funcionario.findMany();
};
