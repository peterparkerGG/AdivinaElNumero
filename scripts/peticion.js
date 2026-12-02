async function peticion() {
    //Registrar nueva partida
    const resCrear = await fetch("http://localhost:3000/partidas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jugador: "Emilio" })
    });
    console.log("Nueva partida:", await resCrear.json());

    //Consultar las partidas
    const resConsultar = await fetch("http://localhost:3000/partidas");
    console.log("Todas las partidas:", await resConsultar.json());

    //Adivinar numero
    const resAdivinar = await fetch("http://localhost:3000/partidas/1", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numero: 5 })
    });
    console.log("Resultado intento:", await resAdivinar.json());
}

peticion();