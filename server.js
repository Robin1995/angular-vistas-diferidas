const express = require('express');
const fs = require('fs');
const path = require('path');
const distFolder = path.join(__dirname, 'dist', 'demo', 'browser');

const template = fs
  .readFileSync(path.join(distFolder, 'index.html'))
  .toString();

const app = express();
const PORT = process.env.PORT || 8080;

app.engine('html', (_, options, callback) => {
  callback(null, template);
});

app.set('view engine', 'html');
app.set('views', distFolder);

app.use(express.static(distFolder));

app.use((_req, res) => {
  res.sendFile(path.join(distFolder, 'index.html'));
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
