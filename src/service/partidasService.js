import { Router } from "express";

const PartidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

//Registrar una partida nueva
PartidasRouter.post("/", (req, res) => {
    const { jugador } = req.body;

    if (jugador === undefined || jugador === null || jugador === "" || jugador.trim() === "") {
        return res.status(400).json({ message: "El jugador es obligatorio" });
    }

    const nuevoId = partidas.length > 0 ? Math.max(...partidas.map(p => p.id)) + 1 : 1;
    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: nuevoId,
        jugador: jugador.trim(),
        numeroSecreto: numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    res.status(201).json(nuevaPartida);
});

//Consultar las partidas
PartidasRouter.get("/", (req, res) => {
    res.status(200).json(partidas);
});

// Adivinar numero
PartidasRouter.patch("/:id", (req, res) => {
    const id = req.params.id;
    const { numero } = req.body;

    if (id === undefined) {
        return res.status(400).json({ error: "El id es obligatorio" });
    }

    if (numero === undefined || numero === null || typeof numero !== "number" || numero < 1 || numero > 10) {
        return res.status(400).json({ message: "El numero es obligatorio y debe estar entre 1 y 10" });
    }

    const partida = partidas.find(partida => partida.id === parseInt(id));

    if (!partida) {
        return res.status(404).json({ message: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ message: "No se puede jugar en una partida finalizada" });
    }

    partida.intentos += 1;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es mayor" });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es menor" });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return res.status(200).json({
        message: "¡Felicidades! Has adivinado el número secreto",
        partida
    });
});

export default PartidasRouter;