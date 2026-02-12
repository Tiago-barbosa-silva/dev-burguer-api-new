'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) { //cria a tabela users

      await queryInterface.createTable('users', { 
        id:{
          primaryKey: true, //chave primaria da tabela, e diz que é um indentificador unico
          allowNull: false, //diz q o campo não pode ser nulo
          type: Sequelize.UUID, // diz que o campo vai ser do tipo UUID, que é um identificador unico
          defaultValue: Sequelize.UUIDV4, //diz que o campo vai ser gerado automaticamente, com o UUIDV4
        },
        name:{
          type: Sequelize.STRING, //diz que o campo vai ser do tipo STRING
          allowNull: false, // diz q o campo não pode ser nulo

        },
        email:{
          type: Sequelize.STRING, //diz que o campo vai ser do tipo STRING
          allowNull: false, // diz q o campo não pode ser nulo
          unique: true, // diz q o campo precisa ser unico
        },
        password_hash:{
          type: Sequelize.STRING, //diz que o campo vai ser do tipo STRING
          allowNull: false, // diz q o campo não pode ser nulo
        },
        admin:{
          type: Sequelize.BOOLEAN, //diz que o campo vai ser do tipo BOOLEAN, verdadeiro ou falso
          defaultValue: false //diz q o campo vai ser falso por padrão
        },
        created_at:{
          type: Sequelize.DATE, //diz que o campo vai ser do tipo DATE
          allowNull: false, // diz q o campo não pode ser nulo
        },
        updated_at:{
          type: Sequelize.DATE, //diz que o campo vai ser do tipo DATE
          allowNull: false, // diz q o campo não pode ser nulo
        },


      
      });
     
  },

  async down (queryInterface) { //deleta a tabela users
  
     await queryInterface.dropTable('users');
     
  }
};
