import userRepository from "../repositories/userRepository.js"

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
    }
}

export default userService