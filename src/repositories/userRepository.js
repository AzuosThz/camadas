import pool from '../configs/Database.js'

const userRepository = {
    selecionar: async () => {
        const sql = `SELECT id, name, email, password FROM users ORDER BY id DESC`
        const [rows] = await pool.execute(sql)
        return rows
    },
    criar: async (name, email, password) => {
        const sql = `INSERT INTO users (name, email, password) VALUES(?, ?, ?);`
        const resultado = await pool.execute(
            sql,
            [name, email, password]
        )
        return resultado
    },
    deletar: async (id) => {
        const sql = `DELETE FROM users WHERE id = ?;`
        const resultado = await pool.execute(sql, [id])
        return resultado    
    },
    atualizar: async (name, email, password,id) => {
        const sql = `UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?;`
        const [rows] = await pool.execute (sql,[name, email, password, id])
        return rows
    },
    selecionarPorEmail: async (email) => {
        const sql = `SELECT id, name, email, password FROM users WHERE email = ?;`
        const rows = await pool.execute(sql, [email])
        return rows[0][0]
    }
} 

export default userRepository