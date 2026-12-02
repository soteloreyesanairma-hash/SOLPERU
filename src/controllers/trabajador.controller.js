//En este archivo contiene la logica de la aplicacion de la tienda
//tenemos: buscar, listar, registrar, actulizar, eliminar
const { pool } = require('../config/database')
const CAMPOS = 'id_trabajador, dni, nombres, apellidos'

//crear - actualizar
const validarCampos = ({ dni, nombres, apellidos } = {}) => {
    const errores = []

    if (dni.trim() === '') errores.push('El DNI es obligatorio')
    if (nombres.trim() === '') errores.push('El nombre es obligatoria')
    if (apellidos.trim() === '') errores.push('El apellido es obligatorio')

    //Es posible tener más de un error
    return errores
}

const listarTrabajador = async (req, res) => {
    try {
        const [trabajadores] = await pool.query(`SELECT ${CAMPOS} FROM trabajadores ORDER BY id_trabajador`)
        res.status(200).json({
            ok: true,
            total: trabajadores.length,
            data: trabajadores
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno del servidor'
        })
    }
}

//Buscar
//API REST => http://miaplicacion.com/api/tiendas/10
const obtenerTrabajador = async (req, res) => {
    try {
        const id = Number(req.params.id)
        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: 'El ID no puede ser negativo o cero'
            })
        }

        const [registro] = await pool.execute(`SELECT * FROM trabajadores WHERE id_trabajador = ?`, [id])
        if (registro.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'No existe el trabajador'
            })
        }
        //Si llegamos hasta aquí, entonces SÍ existe el registro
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

const crearTrabajador = async (req, res) => {
    try {
        const errores = validarCampos(req.body) //req.body contiene todos los a registrar
        if (errores.length > 0) {
            return res.status(400).json({
                ok: false,
                message: 'Verifique los datos solicitados',
                errores
            })
        }

        const { dni, nombres, apellidos } = req.body
        const consulta = `INSERT INTO trabajadores (dni, nombres, apellidos) VALUES (?,?,?)`
        const [registro] = await pool.execute(consulta, [dni, nombres, apellidos])

        res.status(201).json({
            ok: true,
            id: registro.insertId
        })
    } catch (e) {
        //El DNI es UNIQUE en la tabla: MySQL avisa con este código si se repite
        if (e.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                ok: false,
                message: 'Ya existe un trabajador con ese DNI'
            })
        }

        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

const actualizarTrabajador = async (req, res) => {
    try {
        //Obtenemos el id de la tienda (obtenerTrabajador)
        const id = Number(req.params.id)

        if (id < 0) {
            return res.status(400).json({
                ok: false,
                message: 'El ID no puede ser negativo'
            })
        }

        //Validar los campos (crearTrabajador)
        const errores = validarCampos(req.body)
        if (errores.length > 0) {
            return res.status(400).json({
                ok: false,
                message: 'Verifique los datos solicitados',
                errores
            })
        }

        //¿Y si el ID no existe?
        const [existe] = await pool.execute('SELECT id_trabajador FROM trabajadores WHERE id_trabajador = ?', [id])
        if (existe.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'El ID no existe'
            })
        }

        //Finalmente actualizaremos...
        const consulta = 'UPDATE trabajadores SET dni=?, nombres=?, apellidos=? WHERE id_trabajador=?'
        const { dni, nombres, apellidos } = req.body
        const [resultado] = await pool.execute(consulta, [dni, nombres, apellidos, id])

        res.status(200).json({
            ok: true,
            filasAfectadas: resultado.affectedRows
        })
    } catch (e) {
        if (e.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                ok: false,
                message: 'Ya existe un trabajador con ese DNI'
            })
        }

        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}


module.exports = {
    listarTrabajador,
    obtenerTrabajador,
    crearTrabajador,
    actualizarTrabajador,
}