const express = require('express');
const path    = require('path');
const app     = express();

const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// Qualquer rota → index.html (compativel Express 4 e 5)
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('');
  console.log('  ██████╗██████╗  ██████╗ ███╗   ███╗ ██████╗ ███████╗');
  console.log(' ██╔════╝██╔══██╗██╔═══██╗████╗ ████║██╔═══██╗██╔════╝');
  console.log(' ██║     ██████╔╝██║   ██║██╔████╔██║██║   ██║███████╗');
  console.log(' ██║     ██╔══██╗██║   ██║██║╚██╔╝██║██║   ██║╚════██║');
  console.log(' ╚██████╗██║  ██║╚██████╔╝██║ ╚═╝ ██║╚██████╔╝███████║');
  console.log('  ╚═════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚═╝ ╚═════╝ ╚══════╝');
  console.log('');
  console.log(`  BioLink Pro rodando em: http://localhost:${PORT}`);
  console.log('  Pressione CTRL+C para parar.');
  console.log('');
});
