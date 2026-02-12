module.exports = { //configurando o banco de dados
    dialect: 'postgres', // definindo o banco de dados
    host: 'localhost', //definindo o host
    port: 5432,
    username: 'admin', //definindo o usuário
    password: '123456', //definindo a senha
    database: 'dev-burguer-db', //definindo o banco de dados
    define: { //definindo as configurações
        timestamps: true, //coloca a data de criação e atualização do registro no banco
        underscored: true, //transforma o nome das colunas em snake_case
        underscoredAll: true, //transforma o nome das tabelas em snake_case
    },
};