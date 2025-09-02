import { Request, Response } from "express";
import { listandoProdutos } from "../services/produtos";

export const produtosObj = {
  listandoProdutos: async (req: Request, res: Response) => {
    res.json(await listandoProdutos());
  },
};
