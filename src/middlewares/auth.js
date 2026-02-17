import jwt from 'jsonwebtoken';
import authConfig from '../config/auth.js'; //importando objeto de configuração de autenticação de token e tempo de expiração do token

const authMiddlewares = (request, response, next) => {

        const authToken = request.headers.authorization; //pega o token de autenticação do header da requisição

        if(!authToken){ //se não tiver token de autenticação, retorna erro de autenticação

            return response.status(401).json({error: "Token not provided"});

        };

        const token = authToken.split(" ")[1]; //pega o token de autenticação, retirando o "Bearer" do início do token

        try {

            jwt.verify(token, authConfig.secret, (error, decoded) =>{ //verifica se o token de autenticação é válido, passando o token e a chave secreta
                
                if(error){ //se tiver erro de autenticação, retorna erro de autenticação

                    throw Error() //lança um erro de autenticação para ser capturado no catch

                }

                request.userId = decoded.id; //pega o id do usuário do token de autenticação e adiciona na requisição para ser usado nas rotas que precisam de autenticação

            } ); //verifica se o token de autenticação é válido, passando o token e a chave secreta

            
            
        } catch (_error) {

            return response.status(401).json({error: "Token is invalid"}); //se tiver erro de autenticação, retorna erro de autenticação
           

        }
        
        return next(); //se o token de autenticação for valido, continua a requisicao
    };
export default authMiddlewares;