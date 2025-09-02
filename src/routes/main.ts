import { Router } from "express";
export const mainRouter = Router();

import { clientesObj } from "../controllers/clientes";
import { funcionarioObj } from "../controllers/funcionario";
import { produtosObj } from "../controllers/produtos";

mainRouter.get("/clientes", clientesObj.listandoClintes);

mainRouter.get("/clientes/:id", clientesObj.listandoClientesId);

mainRouter.delete("/clientes/:id", clientesObj.deletandoClienteId);

mainRouter.post("/clientes", clientesObj.addCliente);

mainRouter.get("/produtos", produtosObj.listandoProdutos);

mainRouter.get("/funcionario", funcionarioObj.listandoFuncionario);
