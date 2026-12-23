import "reflect-metadata";
import "express-async-errors";
import express, { Response } from "express";
import router from "./router";
import { appDataSource } from "./config/dataSource";
import { errorMiddlewares } from "./middlewares/error";

const app = express();
app.use(express.json());
router(app);

app.use(errorMiddlewares);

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
