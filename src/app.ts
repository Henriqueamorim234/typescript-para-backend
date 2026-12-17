import express, { Response } from "express";
import router from "./router";
import "reflect-metadata";
import { appDataSource } from "./config/dataSource";

const app = express();
app.use(express.json());
router(app);

appDataSource
  .initialize()
  .then(() => {
    console.log("Banco de dados conectado");
  })
  .catch((error) => {
    console.log(error);
  });

app.get("/", (_, res: Response) => {
  res.send("Bem vindo ao curso de TypeScript!");
});

export default app;
