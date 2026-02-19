import { Sequelize } from 'sequelize';
import databaseConfig from '../config/database.cjs'; //importando o arquivo de configuração do banco de dados
import User from '../app/models/User.js'; //importando o model User da pasta models para ser usado na classe Database
import Product from '../app/models/Product.js';
import Category from '../app/models/Category.js';


const models = [User,Product,Category]; //criando um array chamado models para armazenar as models que vão sendo criadas


class Database { //criando uma classe chamada Database para configurar o banco de dados
    constructor(){ // criando um construtor,construtor que vai ser chamado quando a classe for instanciada
        this.init(); //chamando o metodo init
    }

    init(){
    this.connection = new Sequelize(databaseConfig); //criando uma conexão com o banco de dados
    models.map((model)=> model.init(this.connection)).map(model => model.associate && model.associate(this.connection.models) ); //criando as models
    }
}

export default new Database(); // exportar estanciada para ser usada em outros arquivos