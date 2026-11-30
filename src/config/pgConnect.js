//importamos pg desestructurando pool
import {Pool} from 'pg';

//vamos a instanciar
// obs: en producción, estos datos deben guardarse en un archivo .env
export const pool = new Pool({
  user: "postgres",
  host: "127.0.0.1",
  database: "api_node_pg",
  password: "123456",
  port: 5432 // Puerto por defecto de PostgreSQL(docker)
});

/*
async function probarConexion() {
  try {
    const resp = await pool.query("SELECT NOW()");
    console.log("Base de datos PostgreSQL local conectada:", resp.rows[0].now);
  } catch (error) {
   console.log(error)
    console.error("Error al conectar a PostgreSQL:", error);
  }
}

probarConexion();
*/
