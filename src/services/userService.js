import userRepository from "../repositories/userRepository.js"
import bcrypt from "bcrypt"
const userService = {
    recuperarUsuarios: async () => {
        try{
            const resultado = await userRepository.selecionar()
            return resultado
        }
        catch(error){
            console.log(error)
            throw new Error("Erro ao recuperar usuario: " + error.message)
        }
    },
    criarUsuario: async (user) => {
        try{
            const resultado = await userRepository.criar(
            user.name, user.email, user.password
        )
        return resultado
        }
        catch(error){
            console.log(error)
            throw new Error("erro ao criar usuario")
        }
    },
    deletarUsuario: async (id) => {
        try{
            const resultado = await userRepository.deletar(id)
            return resultado
        }
        catch(error){
            console.log(error)
            throw new Error("erro ao deletar usuario")
        }
    },
    atualizarUsuario: async (user) => {
        try{ 
            const resultado = await userRepository.atualizar(user.name, user.email, user.password,user.id)
            return resultado
        }
        catch(error){
            console.log(error)
            throw new Error("erro ao atualizar o usuario")
        }
    },
    recuperarUsuariosPorEmail: async (email) => {
        try{
            const resultado = await userRepository.selecionarPorEmail(email)
            return resultado
        }
        catch(error){
            console.error(error)
            throw new Error("Erro ao recuperar usuario por email " + error.message)
        }
    },
    hashPassword: async(password) => {
        const hashedPassword = await bcrypt.hash(password,10)
        return hashedPassword
    }
}

export default userService