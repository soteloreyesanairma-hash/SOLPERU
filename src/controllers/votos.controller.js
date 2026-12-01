// Este archivo contiene la lógica de la aplicación
const { pool } = require('../config/database')

// Listar todos los votos
const listarVotos = async(req, res) => {
    try {
        const consulta = `
            SELECT
                c.id_candidato AS id,
                CONCAT(c.nombre, ' ', c.apellidos) AS candidato,
                COUNT(v.id_voto) AS votos
            FROM candidatos c
            LEFT JOIN votos v ON c.id_candidato = v.id_candidato
            GROUP BY c.id_candidato, c.nombre, c.apellidos
            ORDER BY c.id_candidato
        `

        const [resultado] = await pool.query(consulta)

        res.status(200).json({
            ok: true,
            total: resultado.length,
            data: resultado
        })

    } catch(e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

// Buscar votos por ID del candidato
const obtenerVoto = async(req, res) => {
    try {
        const id = Number(req.params.id)

        if (id <= 0) {
            return res.status(400).json({
                ok: false,
                message: 'El ID no puede ser negativo o cero'
            })
        }

        const consulta = `
            SELECT
                c.id_candidato AS id,
                CONCAT(c.nombre, ' ', c.apellidos) AS candidato,
                COUNT(v.id_voto) AS votos
            FROM candidatos c
            LEFT JOIN votos v ON c.id_candidato = v.id_candidato
            WHERE c.id_candidato = ?
            GROUP BY c.id_candidato, c.nombre, c.apellidos
        `

        const [resultado] = await pool.execute(consulta, [id])

        if (resultado.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'No existe el candidato'
            })
        }

        res.status(200).json({
            ok: true,
            data: resultado[0]
        })

    } catch(e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

// Exportar funciones
module.exports = {
    listarVotos,
    obtenerVoto
}