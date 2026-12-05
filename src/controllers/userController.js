import User from "../models/User.js"
import userService from "../services/userService.js"

const userController = {
    selecionar: async (req,res) => {
        try{
            const resultado = await userService.recuperarUsuarios()

            res.status(200).json ({
                message: "usuario retornados com sucesso",
                data: resultado
            })
        }
        catch(error){
            console.log(error)
            res.status(500).json({
            message:"erro ao recuperar usuarios.", "error": error.message
            })
        }
    },

    criar: async(req,res) => {
        const {name, email, password} = req.body

        const hashedPassword = await userService.hashPassword(password)

        const user = new User(name, email, hashedPassword)

        try{
            const resultado = await userService.criarUsuario(user)
            res.status(201).json({
                message: "usuario criado com sucesso"
            })
        }
        catch(error){
            console.log(error)
            res.status(500).json({
                message:"erro ao criar usuario.",
                error: error.message
            })
        }
    },
    deletar: async (req, res) => {
        const {id} = req.params

        try{
            const resultado = await userService.deletarUsuario(id)
            res.status(201).json({
                message: "usuario deletado com sucesso"
            })
        }
        catch(error){
            console.log(error)
            res.status(500).json({
                message:"erro ao deletar usuario.",
                error: error.message
            })
        }
    },
    atualizar: async (req, res) => {
        const {name, email, password} = req.body
        const {id} = req.params

        const user = new User(name, email, password, id)

        try{
            const resultado = await userService.atualizarUsuario(user)
            res.status(201).json({
                message: "usuario atualizado com sucesso",
            })
        }
        catch(error){
            console.log(error)
            res.status(500).json({
                message: "erro ao atualizar usuario.",
                error: error.message
            })
            
        }
    }
}

export default userController
