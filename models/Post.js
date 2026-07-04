//Importando os modulos ou a pasta db.js
const db = require('./db');

//Criando uma tabela postagens
const Post = db.sequelize.define('postagens', {
  titulo: {
    type: db.Sequelize.STRING,
  },
  conteudo: {
    type: db.Sequelize.TEXT,
  },
});

//Pra mim dar a possiblidade de importar ele em outros arquivos
module.exports = Post;

//Gerando a tabela postagens no banco de dados
//Comentei para não gerar uma nova tabela
//Post.sync({ force: true });
