//ES06b - Client Echo TCP
const net = require('node:net');
const readline = require('node:readline');

const HOST = process.argv[2] || '127.0.0.1';
const PORT = process.argv[3] || 3000;

const client = net.createConnection({ host: HOST, port: PORT }, () => {
  console.log(`Connesso a ${HOST}:${PORT}`);
});

client.setEncoding('utf8');
client.on('data', (data) => process.stdout.write(`< ${data}`));
client.on('end', () => { console.log('Connessione chiusa dal server'); rl.close(); });
client.on('error', (err) => {
  console.error(`Errore: ${err.message}`);
  process.exit(1);
});

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', (line) => client.write(line + '\n'));
rl.on('close', () => client.end());
