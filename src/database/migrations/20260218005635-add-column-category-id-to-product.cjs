'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

      await queryInterface.addColumn('products', 'category_id', { // adiciona a coluna category_id na tabela products
        type: Sequelize.INTEGER,
        references: { // diz que a coluna category_id é uma chave estrangeira que referencia a tabela categories
          model: 'categories',
          key: 'id'
        },
        onUpdate: 'CASCADE', // se a categoria for atualizada, todos os produtos dessa categoria serao atualizados: true
        onDelete: 'SET NULL', // se a categoria for deletada, o campo category_id dos produtos dessa categoria sera setado como null: true
      });

     
  },

  async down (queryInterface) {
    
      await queryInterface.removeColumn('products', 'category_id'); // remove a coluna category_id da tabela products
     
  }
};
