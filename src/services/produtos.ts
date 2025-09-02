import { PrismaClient } from "../generated/prisma";
const prisma = new PrismaClient();
export const listandoProdutos = () => {
  return prisma.produtos.findMany();
};

export default listandoProdutos;
