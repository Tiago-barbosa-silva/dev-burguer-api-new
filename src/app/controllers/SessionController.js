import * as Yup from 'yup';
import User from '../models/User.js';
import bcrypt from 'bcrypt';

class SessionController {
    async store(request, response) {

        const schema = Yup.object({
            email: Yup.string().email().required(),
            password: Yup.string().min(6).required(),
        });

        const isValid = await schema.isValid(request.body, {abortEarly: false, strict: true}); //valida o corpo da requisicao e ja da erro caso qualquer dado seja preenchido incorretamente 

        const emailOrPasswordIncorrect = () =>{
          return response.status(400).json({error: 'Email or Password incorrect'});
        }

        if(!isValid){ // !isValid => se nao for valido 

            emailOrPasswordIncorrect(); //retorna erro de validacao
        }

         const { email, password } = request.body;

        const existingUser = await User.findOne({ where: { email }, }); //busca o usuario no banco de dados

        if(!existingUser){ // !existingUser => se nao for valido 

            emailOrPasswordIncorrect(); //retorna erro de validação
        }

        const isPasswordCorrect = await bcrypt.compare(password, existingUser.password_hash); //verifica se a senha esta correta dentro da validação dentro do existingUser com bcrypt

        if(!isPasswordCorrect){ // !isPasswordCorrect => se nao for valido 

            emailOrPasswordIncorrect(); //retorna erro de validação
        }

        

        return response.status(200).json({
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            admin: existingUser.admin
        }); //retorna os dados do usuario

        // const { email, password } = request.body;
    }
}

export default new SessionController();