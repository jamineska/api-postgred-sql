export const productosQueries = {
    getAllProducts: `SELECT* FROM productos ORDER BY ID ASC`,

    getAProductsById: `SELECT FROM producto
                    WHERE id =$1`,

    creatAProducts: `INSERT INTO producto (nombre, descripcion)
                    VALUES ($1, $2)
                    RETURNING*`,

    updateAProducts: `UP DATE productos
                    SET (nombre, descripcion)
                    VALUES ($1, $2)
                    WHERE id = $3
                    RETURNING*`,

    deleteAProductsById: `DELETE FROM producto
                        WHERE id = $1
                        RETURNING *`,
};
};