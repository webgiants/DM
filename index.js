const express = require('express');
const app = express();
const port = 3000;
const api = require('./api');

app.use(express.json());
app.use('/api', api);

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
