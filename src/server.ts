import express, { urlencoded } from "express";
import "dotenv/config";
import cors from "cors";
import { mainRouter } from "./routes/main";
import helmet from "helmet";

const server = express();
server.use(helmet());
server.use(cors()); //É o que permite que seu frontend, hospedado em um lugar, possa conversar com sua API, hospedada em outro. Sem isso, o navegador bloquearia a comunicação.
server.use(urlencoded({ extended: true })); //Se você não usar server.use(urlencoded({ extended: true }));, o req.body da sua requisição virá como undefined sempre que receber dados de um formulário HTML.
server.disable("x-powered-by"); //Em resumo, é uma pequena e boa prática para não dar informações desnecessárias sobre seu servidor.
server.use(express.json());

server.use(mainRouter);

const port = process.env.PORT;
server.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
