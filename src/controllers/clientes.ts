import { listClientes, listOnIdCliente, deleteIdCliente, createCliente } from "../services/clientes";
import { Request, Response } from "express";

export const clientesObj = {
  listandoClintes: async (req: Request, res: Response) => {
    res.json(await listClientes());
  },
  listandoClientesId: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const clienteID = await listOnIdCliente(id);
      if (clienteID) {
        res.status(200).json(clienteID);
      } else {
        res.status(404).json({ error: "Cliente não encontrado." });
      }
    } catch (err) {
      res.status(500).json({ error: "Ocorreu um erro ao buscar o cliente." });
    }
  },
  deletandoClienteId: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const clienteID = await deleteIdCliente(id);
      res.status(200).json(clienteID);
    } catch (err) {
      res.status(404).json({ erro: "deu erro" });
      console.log(err);
    }
  },
  addCliente: async (req: Request, res: Response) => {
    try {
      const { id, nome, CPF, endereco, naturezaPG, celular, idCidade } = req.body;
      const ClienteCreate = await createCliente(id, nome, CPF, endereco, naturezaPG, celular, idCidade);
      res.json(ClienteCreate);
    } catch (err) {
      res.status(404).json({ erro: "deu erro" });
      console.log(err);
    }
  },
};

export default clientesObj;
