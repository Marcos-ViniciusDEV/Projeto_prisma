import { Request, Response } from "express";
import { listandoFuncionario } from "../services/funcionario";

export const funcionarioObj = {
  listandoFuncionario: async (req: Request, res: Response) => {
    res.json(await listandoFuncionario());
  },
};

export default funcionarioObj;
