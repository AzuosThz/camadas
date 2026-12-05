class User{
    #id 
    #name  
    #email
    #password

    constructor(name, email, password, id = null){
        this.#name = name
        this.#email = email
        this.#password = password
        this.#id = id
    }

    get id(){
        return this.#id
    }
    get email(){
        return this.#email 
    }
    get password(){
        return this.#password
    }
    get name(){
        return this.#name 
    }

    set email(newEmail){
        this.#email = newEmail
    }
    set password(newPassword){
        this.#password = newPassword
    }
    set name(newName){
        this.#name = newName
    }
}

export default User