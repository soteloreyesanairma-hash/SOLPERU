// Lógica de procesos: listar y buscar por ID
const { pool } = require('../config/database')

// La misma consulta de tu solperu.sql; la guardamos en una constante para usarla dos veces
const CONSULTA = `
    SELECT
        p.id_proceso AS id,
        p.procesos AS procesos,
        CONCAT(c.nombre, ' ', c.apellidos) AS candidatos,
        pr.descripcion AS propuestas
    FROM procesos p
    INNER JOIN inscripciones i ON p.id_proceso = i.id_proceso
    INNER JOIN candidatos c ON i.id_candidato = c.id_candidato
    INNER JOIN propuestas pr ON c.id_candidato = pr.id_candidato
`
const ORDEN = `ORDER BY p.id_proceso, c.id_candidato, pr.id_propuesta`

// Listar todos los procesos con sus candidatos y propuestas
const listarProcesos = async (req, res) => {
    try {
        const [resultado] = await pool.query(`${CONSULTA} ${ORDEN}`)

        res.status(200).json({
            ok: true,
            total: resultado.length,
            data: resultado
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

// Buscar un proceso por ID
const obtenerProceso = async (req, res) => {
    try {
        const id = Number(req.params.id)

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: 'El ID no puede ser negativo o cero'
            })
        }

        const [resultado] = await pool.execute(`${CONSULTA} WHERE p.id_proceso = ? ${ORDEN}`, [id])

        if (resultado.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'No existe el proceso'
            })
        }

        res.status(200).json({
            ok: true,
            total: resultado.length,
            data: resultado
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

module.exports = {
    listarProcesos,
    obtenerProceso
}