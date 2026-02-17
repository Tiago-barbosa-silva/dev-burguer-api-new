

import { Router } from "express"; //importa o Router do express, que vai ser usado para criar as rotas
import UserController from "./app/controllers/UserController.js";
import SessionController from "./app/controllers/SessionController.js";
import ProductController from "./app/controllers/ProductController.js";
import CategoryController from "./app/controllers/CategoryControler.js";
import multerConfig from "./config/multer.cjs";
import multer from "multer";
// import auth from "./config/auth.js";
import authMiddlewares from "./middlewares/auth.js";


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

routes.use(authMiddlewares); //usa o middleware de autenticação para todas as rotas, para que todas as rotas precisem de autenticação


routes.post('/products',upload.single('file'),ProductController.store);
routes.get('/products',ProductController.index);
routes.post('/categories',upload.single('file'),CategoryController.store);
routes.get('/categories',CategoryController.index);



export default routes; //exporta as rotas
