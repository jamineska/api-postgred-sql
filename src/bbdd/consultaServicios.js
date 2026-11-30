export const servicioQueries = {
    getAllService: `SELECT* FROM servicios ORDER BY ID ASC`,

    getAServiceById: `SELECT FROM servicios
                    WHERE id =$1`,

    creatAService: `INSERT INTO (nombre, descripcion)
                    VALUES ($1, $2)
                    RETURNING*`,

    updateAService: `UP DATE servicios
                    SET (nombre, descripcion)
                    VALUES ($1, $2)
                    WHERE id = $3
                    RETURNING*`,

    deleteAServiceById: `DELETE FROM servicios
                        WHERE id = $1
                        RETURNING *`,
};