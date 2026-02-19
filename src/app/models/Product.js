import Sequelize, { Model } from "sequelize";

class Product extends Model {
    static init(sequelize) { //método init é responsável por inicializar o model, passando as colunas da tabela e as configurações do sequelize
        super.init( //super.init é responsável por chamar o método init da classe pai, passando as colunas da tabela e as configurações do sequelize
            {
                name: Sequelize.STRING,
                price: Sequelize.INTEGER,
                path: Sequelize.STRING,
                url:{
                    type: Sequelize.VIRTUAL,
                    get(){
                        return `http://localhost:3001/product-file/${this.path}` //retorna o caminho do arquivo da imagem
                    }
                }
            },
            {
                sequelize, //passa o sequelize como parametro para o construtor da classe Model do sequelize
                tableName: "products", //passa o nome da tabela
            }
        );

        return this;
    }

    static associate(models) { //método associate é responsável por associar o model com outros models, passando os models como parametro
        this.belongsTo(models.Category, {  //associa o produto a uma categoria
            foreignKey: "category_id", //chave estrangeira para a tabela de categorias
            as: "category", //nome da associação
        });
    };
}

export default Product;

//cria uma classe chamada Product que herda da classe Model do sequelize
//a Model tras configurações para configurar o produto, como o nome, preço, caminho da imagem e a url da imagem
//o método init é responsável por inicializar o model, passando as colunas da tabela e as configurações do sequelize
//o método get é responsável por retornar o caminho do arquivo da imagem, concatenando a url base com o caminho da imagem armazenado no banco de dados
// esse arquivo serve para criar a tabela de produtos no banco de dados, onde cada produto tem um nome, preço, caminho da imagem e uma url para acessar a imagem. e tmb faz a conexão com o banco de dados, passando o sequelize como parametro para o construtor da classe Model do sequelize.