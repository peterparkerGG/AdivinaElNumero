import express from "express";
import cors from "cors";
import PartidasRouter from "./service/partidasService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hola mundo desde mi proyecto de Adivina el Numero");
});

app.use("/partidas", PartidasRouter);

export default app;