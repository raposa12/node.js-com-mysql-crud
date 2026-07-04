//Importando os modulo do express
const express = require('express');
//variavel que clona todas as funçoes do express
const app = express();

/*-----------------------------
ROTAS:
------------------------------*/
//criei a rota de home, quando inicializar o programa ele mostra os dados da home.
//req é para requisisao e res é para resposta
//res.send serve para exibir a menssagem.
/*app.get('/', function (req, res) {
  res.send('Seja bem-vindo ao meu app');
});*/

/*crie a rota de sobre, quando digitar o nome da rota no browser ele me devolve a rota com os seus dados ou menssagem*/
/*app.get('/sobre', function (req, res) {
  res.send('Minha pagina sobre');
});*/

app.get('/blog', function (req, res) {
  res.send('Bem-vindo ao meu blog');
});

//----------------------------------------------------------------------------------
/*---------------------------
PARAMETROS:
-----------------------------*/
//Criei tres parametros que vão ser preenchido com os argumentos la no browser
app.get('/ola/:nome/:cargo/:cor', function (req, res) {
  res.send(
    '<h1>Ola ' +
      req.params.nome +
      '</h1>' +
      '<h2>Seu cargo e: ' +
      req.params.cargo +
      '</h1>' +
      '<h3>Sua cor favorita e: ' +
      req.params.cor +
      '</h3>',
  );
});

//------------------------------------------------------------------------------------
/*----------------------------------

Exibindo HTML:

----------------------------------*/

//Caminho para exibir os dados do html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/html/index.html');
});

//exibindo os dados de sobre do arquivo sobre.html
app.get('/sobre', function (req, res) {
  res.sendFile(__dirname + '/html/sobre.html');
});

//criando a porta que serve para  rodar o programa
app.listen(8081, function () {
  console.log('Servidor Rodando na url http://localhost:8081');
});
