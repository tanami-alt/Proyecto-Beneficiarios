import pool from "../db/connection.js"; // Importamos la conexión a la base de datos

const LocalidadModel = {

    // 1. LEER todas las localidades
    getAll: async () => {

        //Ejecutamos la consulta SQL para obtener todas las localidades
        const [rows] = await pool.query(
            "SELECT * FROM Localidad"
        );

        return rows; // Retornamos las localidades obtenidas
    },

    // 2. CREAR una nueva localidad
    create: async (Id_Localidad, Localidad) => {

        const query =
            "INSERT INTO Localidad (Id_Localidad, Localidad) VALUES (?, ?)";

        //Los signos de interrogación son placeholders para prevenir inyecciones SQL
        const [result] =
            await pool.query(
                query,
                [Id_Localidad, Localidad]
            );

        return result;
    },

    // 3. ACTUALIZAR una localidad existente
    update: async (Id_Localidad, Localidad) => {

        const query =
            "UPDATE Localidad SET Localidad = ? WHERE Id_Localidad = ?";

        const [result] =
            await pool.query(
                query,
                [Localidad, Id_Localidad]
            );

        return result;
    },

    // 4. ELIMINAR una localidad
    delete: async (Id_Localidad) => {

        const query =
            "DELETE FROM Localidad WHERE Id_Localidad = ?";

        const [result] =
            await pool.query(
                query,
                [Id_Localidad]
            );

        return result;
    }

};

export default LocalidadModel;