import pool from "../db/connection.js"; // Importamos la conexión a la base de datos

const EtniaModel = {

    // 1. LEER todas las etnias
    getAll: async () => {

        //Ejecutamos la consulta SQL para obtener todas las etnias
        const [rows] = await pool.query(
            "SELECT * FROM Etnia"
        );

        return rows; // Retornamos las etnias obtenidas
    },

    // 2. CREAR una nueva etnia
    create: async (ETNIA_ID, GRUPO_ETNICO) => {

        const query =
            "INSERT INTO Etnia (ETNIA_ID, GRUPO_ETNICO) VALUES (?, ?)";

        //Los signos de interrogación son placeholders para prevenir inyecciones SQL
        const [result] =
            await pool.query(
                query,
                [ETNIA_ID, GRUPO_ETNICO]
            );

        return result;
    },

    // 3. ACTUALIZAR una etnia existente
    update: async (ETNIA_ID, GRUPO_ETNICO) => {

        const query =
            "UPDATE Etnia SET GRUPO_ETNICO = ? WHERE ETNIA_ID = ?";

        const [result] =
            await pool.query(
                query,
                [GRUPO_ETNICO, ETNIA_ID]
            );

        return result;
    },

    // 4. ELIMINAR una etnia
    delete: async (ETNIA_ID) => {

        const query =
            "DELETE FROM Etnia WHERE ETNIA_ID = ?";

        const [result] =
            await pool.query(
                query,
                [ETNIA_ID]
            );

        return result;
    }

};

export default EtniaModel;