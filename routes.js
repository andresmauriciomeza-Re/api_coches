import { Router } from "express";
import { body, param } from "express-validator";
import controller from "./controller.js";

const routes = Router({ strict: true });

// ================================
// CREAR COCHE
// POST /create
// ================================
routes.post(
    "/create",
    [
        body("Matricula", "La matrícula es obligatoria")
            .trim()
            .not()
            .isEmpty(),

        body("Marca", "La marca es obligatoria")
            .trim()
            .not()
            .isEmpty(),

        body("Modelo", "El modelo es obligatorio")
            .trim()
            .not()
            .isEmpty(),

        body("Color")
            .optional()
            .trim(),

        body("Precio", "El precio debe ser numérico")
            .isFloat()
            .toFloat(),

        body("Extras")
            .optional()
            .trim(),

        body("CodigoCliente")
            .optional()
            .isInt()
            .toInt(),

        body("Puertas")
            .optional()
            .isInt()
            .toInt(),
    ],
    controller.validation,
    controller.create
);

// ================================
// OBTENER TODOS LOS COCHES
// GET /coches
// ================================
routes.get("/coches", controller.show_cars);

// ================================
// OBTENER COCHE POR MATRÍCULA
// GET /coche/:matricula
// ================================
routes.get(
    "/coche/:matricula",
    [
        param("matricula", "Matrícula inválida")
            .trim()
            .not()
            .isEmpty()
    ],
    controller.validation,
    controller.show_cars
);

// ================================
// EDITAR COCHE
// PUT /edit
// ================================
routes.put(
    "/edit",
    [
        body("Matricula", "La matrícula es obligatoria")
            .trim()
            .not()
            .isEmpty(),

        body("Marca").optional().trim(),
        body("Modelo").optional().trim(),
        body("Color").optional().trim(),
        body("Precio").optional().isFloat().toFloat(),
        body("Extras").optional().trim(),
        body("CodigoCliente").optional().isInt().toInt(),
        body("Puertas").optional().isInt().toInt(),
    ],
    controller.validation,
    controller.edit_car
);

// ================================
// ELIMINAR COCHE
// DELETE /delete
// ================================
routes.delete(
    "/delete",
    [
        body("Matricula", "La matrícula es obligatoria")
            .trim()
            .not()
            .isEmpty(),
    ],
    controller.validation,
    controller.delete_car
);

export default routes;
