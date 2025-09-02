import { PrismaClient } from "../generated/prisma";
const prisma = new PrismaClient();

export const listClientes = async () => {
  return await prisma.cliente.findMany();
};

export const listOnIdCliente = async (id: string) => {
  return await prisma.cliente.findUnique({
    where: {
      id: parseInt(id),
    },
  });
};

export const deleteIdCliente = async (id: string) => {
  return await prisma.cliente.delete({
    where: {
      id: parseInt(id),
    },
  });
};

export const createCliente = async (id: number, nome: string, CPF: string, endereco: string, naturezaPG: string, celular: string, idCidade: number) => {
  return await prisma.cliente.create({
    data: {
      id: id,
      nome: nome,
      CPF: CPF,
      endereco: endereco,
      naturezaPG: naturezaPG,
      celular: celular,
      idCidade: idCidade,
    },
  });
};
