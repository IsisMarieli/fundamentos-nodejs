import express, { response } from 'express';

const app = express();

app.use(express.json());

// / -> path , requisição e resposta
// metodo GET
app.get("/courses", (request, response) => {
    const query = request.query;  // query params
    console.log(query);
    return response.json([
        "Curso 1",
        "Curso 2",
        "Curso 3",
    ]);
});

// metodo POST
app.post("/courses", (request, response) => {
    const body = request.body;  // body params
    console.log(body);
    return response.json([
        "Curso 1",
        "Curso 2",
        "Curso 3",
        "Curso 4",
    ]);
});

// medoto PUT
app.put("/courses/:id", (request, response) => {
    const { id } = request.params; // route params
    console.log(id);

    return response.json([
        "Curso 6",
        "Curso 2",
        "Curso 3",
        "Curso 4",
    ]);
});

// medoto patch
app.patch("/courses/:id", (request, response) => {
    return response.json([
        "Curso 6",
        "Curso 2",
        "Curso 3",
        "Curso 4",
    ]);
});

// metodo delete
app.delete("/courses/:id", (request, response) => {
    return response.json([
        "Curso 6",
        "Curso 2",
        "Curso 4",
    ]);
});

// return response.send("Hello,World!");

//localhost:port
app.listen(3333, () => {
    console.log(`Servidor Rodando em http://localhost:${3333}`)
});