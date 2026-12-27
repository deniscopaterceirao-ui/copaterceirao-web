import { createServer, request as httpRequest } from 'node:http';
import { connect } from 'node:net';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const PASTA = resolve(process.argv[2] ?? 'build');
const PORTA = Number(process.argv[3] ?? 3001);
const API_HOST = process.env.API_HOST ?? '127.0.0.1';
const API_PORTA = Number(process.argv[4] ?? 3000);

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};

async function arquivoDoBuild(pathname) {
  const caminho = normalize(join(PASTA, pathname));
  if (!caminho.startsWith(PASTA + '/')) return null;
  try {
    return (await stat(caminho)).isFile() ? caminho : null;
  } catch {
    return null;
  }
}

function ehNavegacao(req) {
  return req.method === 'GET' && (req.headers.accept ?? '').includes('text/html');
}

async function servirArquivo(res, caminho) {
  const corpo = await readFile(caminho);
  const imutavel = caminho.startsWith(join(PASTA, 'static') + '/');
  res.writeHead(200, {
    'Content-Type': TIPOS[extname(caminho)] ?? 'application/octet-stream',
    'Cache-Control': imutavel ? 'public, max-age=31536000, immutable' : 'no-cache',
  });
  res.end(corpo);
}

function repassarParaApi(req, res) {
  const pedido = httpRequest(
    { host: API_HOST, port: API_PORTA, method: req.method, path: req.url, headers: req.headers },
    (resposta) => {
      res.writeHead(resposta.statusCode ?? 502, resposta.headers);
      resposta.pipe(res);
    },
  );
  pedido.on('error', () => {
    if (!res.headersSent) res.writeHead(502);
    res.end('api fora do ar');
  });
  req.pipe(pedido);
}

const servidor = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const arquivo = await arquivoDoBuild(pathname);
  if (arquivo) return servirArquivo(res, arquivo);
  if (ehNavegacao(req)) return servirArquivo(res, join(PASTA, 'index.html'));
  repassarParaApi(req, res);
});

servidor.on('upgrade', (req, socket, cabeca) => {
  const api = connect(API_PORTA, API_HOST, () => {
    const cabecalhos = Object.entries(req.headers).map(([nome, valor]) => `${nome}: ${valor}`);
    api.write([`${req.method} ${req.url} HTTP/1.1`, ...cabecalhos, '', ''].join('\r\n'));
    api.write(cabeca);
    socket.pipe(api).pipe(socket);
  });
  api.on('error', () => socket.destroy());
  socket.on('error', () => api.destroy());
});

servidor.listen(PORTA, () => {
  console.log(`web em http://localhost:${PORTA} (api repassada para ${API_HOST}:${API_PORTA})`);
});
