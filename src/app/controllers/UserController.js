/*
store -> Cria um novo dado no banco de dados
index -> Busca todos os dados no banco de dados
show -> Busca um dado especifico no banco de dados
update -> Atualiza um dado no banco de dados
delete -> Deleta um dado no banco de dados
*/
import { v4 } from "uuid";
import User from "../models/User.js";
import * as Yup from 'yup'; // importa tudo da biblioteca Yup
import bcrypt from 'bcrypt'; // importa o bcrypt, para criptografar a senha
 


class UserController {
    async store(request, response){

        const schema = Yup.object({ // cria um objeto de validacao para que o usuario preencha todos os campos corretamente sem mudar os tipos
            name: Yup.string().required(),
            email: Yup.string().email().required(),
            password: Yup.string().min(6).required(),
            admin: Yup.boolean(),
        })

        try {
            schema.validateSync(request.body,{abortEarly: false, strict: true}); //valida o corpo da requisicao//abortEarly: false => retorna todos os erros de validacao//strict: true => para não ter converção nos tipos de dados
        } catch (err) {
            return response.status(400).json({error: err.errors}); //retorna os erros de validacao
        }

        


    
    const{ name, email, password, admin }= request.body; // requisita os dados do corpo da requisicao

    const existingUser = await User.findOne({ where: { email } }); //busca o usuario no banco de dados

    if(existingUser){
        return response.status(400).json({
            error: 'This Email already exists',
        });
    }

    const password_hash = await bcrypt.hash(password, 10); // bcrypt serve para criptografar a senha do usuario no banco de dados, para mais segurança

  const user = await User.create({  
   id:v4(),
    name,
     email,
      password_hash,
       admin 
            }); //cria um usuario


   return response.status(201).json({
    id: user.id,
    name: user.name,
     email: user.email,
     admin: user.admin,
    }
   ); //retorna o usuario, com o status 201

    }


}

export default new UserController();