//Importando os modulo do express
const express = require('express');
//variavel que clona todas as funçoes do express
const app = express();
//Importando os modulos de handlebars
const handlebars = require('express-handlebars');
//Importando os modulos de body-parser
const bodyParser = require('body-parser');
//importando os mudulos ou arquivo Post.js
const Post = require('./models/Post');
const { where } = require('sequelize');

//Config
//Template Engine
//usando o handlebars como template engine do nosso projeto
//Graças ao handlebars eu consigo criar a conexão com o html
app.engine('handlebars', handlebars.engine({ defaultLayout: 'main' }));
app.set('view engine', 'handlebars');
//Configurando o body-parser
//Body Parser
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

//Quando cadastrar os dados no banco de dados ele me redericiona pra essa rota de home
app.get('/', function (req, res) {
  //Pra listar todos os dados salvo no banco de dados
  Post.findAll({ order: [['id', 'DESC']] }).then(function (posts) {
    res.render('home', { posts: posts });
  });
});

//Rotas
//Caminho para exibir os dados do formulario.handlebars
//exibindo os formularios do arquivo formulario.handlebars
app.get('/cad', function (req, res) {
  res.render('formulario');
});

//Rota do tipo post
/*Quando eu preencher os dados do formulario praticamente ele ta cadastrando esses dados no banco de dados e apos os cadastro ele me redericiona para pagina home. */
app.post('/add', function (req, res) {
  Post.create({
    titulo: req.body.titulo,
    conteudo: req.body.conteudo,
  })
    .then(function () {
      res.redirect('/');
    })
    .catch(function (erro) {
      res.send('Houve um erro: ' + erro);
    });
});

//Funcão de deletar os posts ou valores salvos no banco de dados
/*Quando deletar um post ou valor do banco de dado ele me redericiona para essa rota de deletar com a messagem Postagem deletada com sucesso*/
app.get('/deletar/:id', function (req, res) {
  Post.destroy({ where: { id: req.params.id } })
    .then(function () {
      res.send('Postagem deletada com sucesso');
    })
    .catch(function (erro) {
      res.send('Esta postagem não existe');
    });
});

//criando a porta que serve para  rodar o programa
app.listen(8081, function () {
  console.log('Servidor Rodando na url http://localhost:8081');
});
