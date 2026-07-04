//importando os modulos do sequlize para conexao com o banco.
const Sequelize = require('sequelize');
//Conexão com o banco de dados MySql
//Criando a conexão com banco postapp
const sequelize = new Sequelize('postapp', 'root', '123456', {
  host: 'localhost',
  dialect: 'mysql',
  query: { raw: true },
});

module.exports = {
  Sequelize: Sequelize,
  sequelize: sequelize,
};
