const express = require('express');
const path = require('path');
const app = express();
const routes = require('./app_server/routes/index');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'app_server/views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', routes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`MotoGP server running on port ${port}`));
