import { validationResult, matchedData } from "express-validator";
import DB from "./database.js";

const validation_result = validationResult.withDefaults({
    formatter: error => error.msg,
});

class Controller {

    // ======================
    // VALIDACIÓN
    // ======================
    static validation = (req, res, next) => {
        const errors = validation_result(req).mapped();

        if (Object.keys(errors).length > 0) {
            return res.status(422).json({
                ok: 0,
                status: 422,
                errors,
            });
        }
        next();
    };

    // ======================
    // CREAR COCHE
    // ======================
    static create = async (req, res, next) => {
        const data = matchedData(req);

        try {
            await DB.execute(
                `INSERT INTO \`coches vendidos\`
                (\`Matrícula\`, Marca, Modelo, Color, Precio, \`Extras instalados\`, \`Código cliente\`, \`número de puertas\`)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    data.Matricula,
                    data.Marca,
                    data.Modelo,
                    data.Color || null,
                    data.Precio || null,
                    data.Extras || null,
                    data.CodigoCliente || null,
                    data.Puertas || null,
                ]
            );

            res.status(201).json({
                ok: 1,
                status: 201,
                message: "Coche creado correctamente",
            });

        } catch (e) {
            next(e);
        }
    };

    // ======================
    // MOSTRAR COCHES
    // ======================
    static show_cars = async (req, res, next) => {
        try {
            let sql = "SELECT * FROM `coches vendidos`";
            let params = [];

            if (req.params.matricula) {
                sql += " WHERE `Matrícula` = ?";
                params.push(req.params.matricula);
            }

            const [rows] = await DB.query(sql, params);

            if (rows.length === 0 && req.params.matricula) {
                return res.status(404).json({
                    ok: 0,
                    status: 404,
                    message: "Matrícula no encontrada",
                });
            }

            res.json({
                ok: 1,
                status: 200,
                data: req.params.matricula ? rows[0] : rows,
            });

        } catch (e) {
            next(e);
        }
    };

    // ======================
    // EDITAR COCHE
    // ======================
    static edit_car = async (req, res, next) => {
        try {
            const data = matchedData(req);

            const [row] = await DB.query(
                "SELECT * FROM `coches vendidos` WHERE `Matrícula` = ?",
                [data.Matricula]
            );

            if (row.length !== 1) {
                return res.status(404).json({
                    ok: 0,
                    status: 404,
                    message: "Matrícula no encontrada",
                });
            }

            const coche = row[0];

            await DB.execute(
                `UPDATE \`coches vendidos\`
                 SET Marca=?, Modelo=?, Color=?, Precio=?, \`Extras instalados\`=?, \`Código cliente\`=?, \`número de puertas\`=?
                 WHERE \`Matrícula\`=?`,
                [
                    data.Marca || coche.Marca,
                    data.Modelo || coche.Modelo,
                    data.Color || coche.Color,
                    data.Precio || coche.Precio,
                    data.Extras || coche["Extras instalados"],
                    data.CodigoCliente || coche["Código cliente"],
                    data.Puertas || coche["número de puertas"],
                    data.Matricula,
                ]
            );

            res.json({
                ok: 1,
                status: 200,
                message: "Coche actualizado correctamente",
            });

        } catch (e) {
            next(e);
        }
    };

    // ======================
    // ELIMINAR COCHE
    // ======================
    static delete_car = async (req, res, next) => {
        try {
            const [result] = await DB.execute(
                "DELETE FROM `coches vendidos` WHERE `Matrícula` = ?",
                [req.body.Matricula]
            );

            if (result.affectedRows > 0) {
                return res.json({
                    ok: 1,
                    status: 200,
                    message: "Coche eliminado correctamente",
                });
            }

            res.status(404).json({
                ok: 0,
                status: 404,
                message: "Matrícula no encontrada",
            });

        } catch (e) {
            next(e);
        }
    };
}

export default Controller;
