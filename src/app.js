import express from 'express'; //importa o express do node modules // express é um framework que tras pacotes de ferramentas para desenvolvimento web
import routes from './routes.js'; //importa as rotas do arquivo routes.js
import fileRoutesConfig from './config/fileRoutes.cjs';

const app = express(); //cria uma aplicação express oara rodar o servidor e fazer as rotas



app.use(express.json()); //usa o json para fazer as rotas
app.use(express.urlencoded({ extended: true })); //usa o urlencoded para fazer as rotas
app.use('/product-file', fileRoutesConfig);

app.use(routes); //usa as rotas, para rodar as rotas

export default app; //exporta o app para ser usado em outros arquivos