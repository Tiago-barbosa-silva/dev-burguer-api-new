'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
 
     await queryInterface.createTable('products', { 
      id: {
        type:  Sequelize.INTEGER, // INTEGER -> cria o id na ordem que for criada
        allowNull: false, // diz q o campo nao pode ser nulo
        primaryKey: true, // diz que o campo e uma chave primaria
        autoIncrement: true, // diz q o campo vai ser gerado automaticamente
      },

      name:{
        type: Sequelize.STRING, //diz que o campo vai ser do tipo STRING
        allowNull: false, // diz q o campo nao pode ser nulo
      },
      price:{
        type : Sequelize.INTEGER, //diz que o campo vai ser do tipo INTEGER
        allowNull: false, // diz q o campo nao pode ser nulo
      },
      path:{
        type: Sequelize.STRING, //diz que o campo vai ser do tipo STRING
        allowNull: false, // diz q o campo nao pode ser nulo
      },
      category:{
        type: Sequelize.STRING, //diz que o campo vai ser do tipo STRING
        allowNull: false, // diz q o campo nao pode ser nulo
      },
      created_at:{
        type: Sequelize.DATE, //diz que o campo vai ser do tipo DATE
        allowNull: false, // diz q o campo nao pode ser nulo
      },
      updated_at:{
        type: Sequelize.DATE, //diz que o campo vai ser do tipo DATE
        allowNull: false, // diz q o campo nao pode ser nulo
      },
    
    });
     
  },

  async down (queryInterface, ) {
   
    await queryInterface.dropTable('products');
     
  }
};
