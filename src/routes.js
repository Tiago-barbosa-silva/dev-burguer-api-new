

import { Router } from "express"; //importa o Router do express, que vai ser usado para criar as rotas
import UserController from "./app/controllers/UserController.js";
import SessionController from "./app/controllers/SessionController.js";
import ProductController from "./app/controllers/ProductController.js";
import multerConfig from "./config/multer.cjs";
import multer from "multer";

const routes = new Router(); //cria uma instancia da classe Router

const upload = multer(multerConfig);


// metodos http, get, post, put, delete
/*
get -> Busca um dado no banco de dados
post -> Cria um dado no banco de dados
put/patch -> Atualiza um dado no banco de dados
delete -> Deleta um dado no banco de dados
*/
routes.post('/users',UserController.store); //cria uma rota para criar um usuario
routes.post('/session',SessionController.store); //cria uma rota para logar um usuario
routes.post('/products',upload.single('file'),ProductController.store)
routes.get('/products',ProductController.index)



export default routes; //exporta as rotas
