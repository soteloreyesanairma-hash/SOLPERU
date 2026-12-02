// Lógica del sufragio: validar DNI, procesos habilitados y los candidatos
const { pool } = require('../config/database')

// Buscar un trabajador por su DNI
const buscarPorDni = async (req, res) => {
    try {
        const dni = req.params.dni

        if (dni.length !== 8 || isNaN(dni)) {
            return res.status(400).json({
                ok: false,
                message: 'El DNI debe tener 8 números'
            })
        }

        const [registro] = await pool.execute(
            'SELECT id_trabajador, dni, nombres, apellidos FROM trabajadores WHERE dni = ?',
            [dni]
        )

        if (registro.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'El DNI no está registrado'
            })
        }

        res.status(200).json({
            ok: true,
            data: registro[0]
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

// Listar solo los procesos en los que SÍ se puede sufragar
const listarProcesosHabilitados = async (req, res) => {
    try {
        const [resultado] = await pool.query(
            `SELECT id_proceso, procesos, fecha FROM procesos WHERE estado = 'HABILITADO' ORDER BY id_proceso`
        )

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

// Listar los candidatos inscritos en un proceso
const listarCandidatos = async (req, res) => {
    try {
        const id = Number(req.params.id)

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: 'El ID no puede ser negativo o cero'
            })
        }

        // Primero revisamos que el proceso exista y esté habilitado
        const [proceso] = await pool.execute('SELECT estado FROM procesos WHERE id_proceso = ?', [id])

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

        const [candidatos] = await pool.execute(
            `SELECT c.id_candidato, CONCAT(c.nombre, ' ', c.apellidos) AS candidato, c.slogan
             FROM candidatos c
             INNER JOIN inscripciones i ON c.id_candidato = i.id_candidato
             WHERE i.id_proceso = ?
             ORDER BY c.id_candidato`,
            [id]
        )

        res.status(200).json({
            ok: true,
            total: candidatos.length,
            data: candidatos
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
    buscarPorDni,
    listarProcesosHabilitados,
    listarCandidatos
}