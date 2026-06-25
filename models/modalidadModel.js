import pool from "../db/connection.js"; // Importamos la conexión a la base de datos

const ModalidadModel = {

    // 1. LEER todas las modalidades
    getAll: async () => {

        //Ejecutamos la consulta SQL para obtener todas las modalidades
        const [rows] = await pool.query(
            "SELECT * FROM Modalidad"
        );

        return rows; // Retornamos las modalidades obtenidas
    },

    // 2. CREAR una nueva modalidad
    create: async (ID_MODALIDAD, MODALIDADCORTE) => {

        const query =
            "INSERT INTO Modalidad (ID_MODALIDAD, MODALIDADCORTE) VALUES (?, ?)";

        //Los signos de interrogación son placeholders para prevenir inyecciones SQL
        const [result] =
            await pool.query(
                query,
                [ID_MODALIDAD, MODALIDADCORTE]
            );

        return result;
    },

    // 3. ACTUALIZAR una modalidad existente
    update: async (ID_MODALIDAD, MODALIDADCORTE) => {

        const query =
            "UPDATE Modalidad SET MODALIDADCORTE = ? WHERE ID_MODALIDAD = ?";

        const [result] =
            await pool.query(
                query,
                [MODALIDADCORTE, ID_MODALIDAD]
            );

        return result;
    },

    // 4. ELIMINAR una modalidad
    delete: async (ID_MODALIDAD) => {

        const query =
            "DELETE FROM Modalidad WHERE ID_MODALIDAD = ?";

        const [result] =
            await pool.query(
                query,
                [ID_MODALIDAD]
            );

        return result;
    }

};

export default ModalidadModel;