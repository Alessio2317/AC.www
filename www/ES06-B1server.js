// ES06b - Echo Server TCP
const net = require('node:net');

const PORT = process.argv[2] || 3000;
const HOST = '0.0.0.0';
let clientCount = 0;

const server = net.createServer((socket) => {
  const id = ++clientCount;
  const remote = `${socket.remoteAddress}:${socket.remotePort}`;
  console.log(`[#${id}] Client connesso: ${remote}`);

  socket.setEncoding('utf8');
  socket.write('Benvenuto nell\'Echo Server! Scrivi "exit" per uscire.\r\n');

  let buffer = '';
  socket.on('data', (chunk) => {
    buffer += chunk;
    let idx;
    // gestisce i messaggi riga per riga (compatibile con telnet/netcat)
    while ((idx = buffer.search(/\r?\n/)) !== -1) {
      const line = buffer.slice(0, idx);
      buffer = buffer.slice(idx).replace(/^\r?\n/, '');
      console.log(`[#${id}] Ricevuto: ${line}`);

      if (line.trim().toLowerCase() === 'exit') {
        socket.end('Arrivederci!\r\n');
        return;
      }
      socket.write(`ECHO: ${line}\r\n`);
    }
  });

  socket.on('end', () => console.log(`[#${id}] Client disconnesso`));
  socket.on('error', (err) => console.error(`[#${id}] Errore socket: ${err.message}`));
});

server.on('error', (err) => {
  console.error(`Errore server: ${err.message}`);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Echo server in ascolto su ${HOST}:${PORT}`);
});

process.on('SIGINT', () => {
  console.log('\nChiusura server...');
  server.close(() => process.exit(0));
});
