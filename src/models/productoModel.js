import { productosQueries } from "../bbdd/consultaProductos.js";
import pool from "../config/pgConnect.js";


export const productModel = {
    //getAllService
    async findAllProducts () {
        try {
            const query = productosQueries.getAllProducts;
            const result = await pool.query (query);
            return result.rows; // Devuelve el array con los registros
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //getAServiceById
    async  findProductById() {
        try {
            const query = productosQueries.getAProductsById;
            const result = await pool.query (query);
            return result.rows; // Devuelve un registro
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //creatAService
    async creatProduct (nombre, descripcion) {
        try {
            const query = productosQueries.creatAProducts;
            const values = [nombre, descripcion];
            const result = await pool.query (query, values);
            return result.rows[0]; // Devuelve los registros recien creados
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //updateAService
    async updateById (nombre, descripcion) {
        try {
            const query = productosQueries.updateAProducts;
            const values = [nombre, descripcion];
            const result = await pool.query (query, values);
            return result.rows[0] || null; // Devuelve el registro cambiado o nulo si ya existe
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //deleteAServiceById
    async deleteProductById (id) {
        try {
            const query = productosQueries.deleteAProductsById;
            const values = [id];
            const result = await pool.query (query, values);
            return result.rows[0] || null; // // Si el ID no existe, devuelve null
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },
};