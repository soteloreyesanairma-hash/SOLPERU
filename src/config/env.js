//Valida que la información de .env sea correcta
require('dotenv').config()

module.exports = {
  port: process.env.PORT || 3001,
  db: {
    host: process.env.DB_HOST || 'localhost',
    port:Number(process.env.DB_PORT) || 3307,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'solperu',
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10
  }
}