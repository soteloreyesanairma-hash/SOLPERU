// Este archivo contiene la lógica de la aplicación
const { pool } = require('../config/database')

// Listar todos los votos
const listarVotos = async (req, res) => {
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

    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

// Buscar votos por ID del candidato
const obtenerVoto = async (req, res) => {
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

    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

// Registrar un voto
const registrarVoto = async (req, res) => {
    try {
        const id_trabajador = Number(req.body.id_trabajador)
        const id_proceso = Number(req.body.id_proceso)
        const id_candidato = Number(req.body.id_candidato)

        // 1. Los tres datos deben ser números válidos
        if (!(id_trabajador > 0) || !(id_proceso > 0) || !(id_candidato > 0)) {
            return res.status(400).json({
                ok: false,
                message: 'Faltan datos para registrar el voto'
            })
        }

        // 2. El proceso debe existir y estar habilitado
        const [proceso] = await pool.execute(
            'SELECT estado FROM procesos WHERE id_proceso = ?', [id_proceso]
        )
        if (proceso.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'No existe el proceso'
            })
        }
        if (proceso[0].estado === 'INHABILITADO') {
            return res.status(403).json({
                ok: false,
                message: 'El proceso está inhabilitado, no se puede sufragar'
            })
        }

        // 3. El candidato debe estar inscrito en ese proceso
        const [inscrito] = await pool.execute(
            'SELECT id_inscripcion FROM inscripciones WHERE id_proceso = ? AND id_candidato = ?',
            [id_proceso, id_candidato]
        )
        if (inscrito.length === 0) {
            return res.status(400).json({
                ok: false,
                message: 'El candidato no pertenece a ese proceso'
            })
        }

        // 4. El trabajador debe existir
        const [trabajador] = await pool.execute(
            'SELECT id_trabajador FROM trabajadores WHERE id_trabajador = ?', [id_trabajador]
        )
        if (trabajador.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'No existe el trabajador'
            })
        }

        // 5. No puede votar dos veces en el mismo proceso
        const [yaVoto] = await pool.execute(
            'SELECT id_voto FROM votos WHERE id_trabajador = ? AND id_proceso = ?',
            [id_trabajador, id_proceso]
        )
        if (yaVoto.length > 0) {
            return res.status(409).json({
                ok: false,
                message: 'Este trabajador ya votó en este proceso'
            })
        }

        // Si pasó todas las revisiones, guardamos el voto
        const [registro] = await pool.execute(
            'INSERT INTO votos (id_trabajador, id_proceso, id_candidato) VALUES (?,?,?)',
            [id_trabajador, id_proceso, id_candidato]
        )

        res.status(201).json({
            ok: true,
            id: registro.insertId,
            message: 'Voto registrado correctamente'
        })

    } catch (e) {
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
    obtenerVoto,
    registrarVoto
}