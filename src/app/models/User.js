import Sequelize, { Model } from 'sequelize' //importa a classe Model do sequelize

class User extends Model { //cria uma classe chamada User que herda da classe Model do sequelize  // a Model tras configurações para configurar o usuário
 static init (sequelize) { //cria um metodo statico chamado init que recebe o sequelize como parametro
     super.init({ // chama o construtor da classe Model do sequelize para configurar o usuário
        name:  Sequelize.STRING, // passa o name como string
        email: Sequelize.STRING, // passa o email como string
        password_hash: Sequelize.STRING, // passa o password_hash como string
        admin: Sequelize.BOOLEAN, // passa o admin como boolean
      }, 
      {
         sequelize, //passa o sequelize como parametro para o construtor da classe Model do sequelize
         tableName: 'users', //passa o nome da tabela
      },
    );

    return this;
  }
 }

export default User; //exporta a classe User para ser usada em outros arquivos
