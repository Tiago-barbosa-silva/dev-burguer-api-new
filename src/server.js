import app from './app.js'; //tras o app.js

import './database/index.js'; // tras o database para rodar o banco de dados sempre que o servidor for iniciado

app.listen(3001, () => {
  console.log('application running on port 3001');
}); //faz o servidor ouvir a porta 3001
