import express from "express";
import routes from "./routes.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(routes);

// Middleware de errores
app.use((err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Error interno del servidor";

    res.status(err.statusCode).json({
        message: err.message,
    });
});

app.listen(port, () =>
    console.log(`Servidor escuchando en el puerto ${port}`)
);
