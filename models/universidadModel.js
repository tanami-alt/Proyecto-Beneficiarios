import pool from "../db/connection.js"; // Importamos la conexión a la base de datos

const UniversidadModel = {

    // 1. LEER todas las localidades
    getAll: async () => {

        //Ejecutamos la consulta SQL para obtener todas las localidades
        const [rows] = await pool.query(
            "SELECT * FROM Universidad"
        );

        return rows; // Retornamos las localidades obtenidas
    },

    // 2. CREAR una nueva localidad
    create: async (CODIGO_SNIES, NOMBRE_INSTITUCION) => {

        const query =
            "INSERT INTO Universidad (CODIGO_SNIES, NOMBRE_INSTITUCION) VALUES (?, ?)";

        //Los signos de interrogación son placeholders para prevenir inyecciones SQL
        const [result] =
            await pool.query(
                query,
                [CODIGO_SNIES, NOMBRE_INSTITUCION]
            );

        return result;
    },

    // 3. ACTUALIZAR una localidad existente
    update: async (CODIGO_SNIES, NOMBRE_INSTITUCION) => {

        const query =
            "UPDATE Universidad SET NOMBRE_INSTITUCION = ? WHERE CODIGO_SNIES = ?";

        const [result] =
            await pool.query(
                query,
                [NOMBRE_INSTITUCION, CODIGO_SNIES]
            );

        return result;
    },

    // 4. ELIMINAR una localidad
    delete: async (CODIGO_SNIES) => {

        const query =
            "DELETE FROM Universidad WHERE CODIGO_SNIES = ?";

        const [result] =
            await pool.query(
                query,
                [CODIGO_SNIES]
            );

        return result;
    }

};

export default UniversidadModel;