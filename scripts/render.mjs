#!/usr/bin/env node
/**
 * Rendu headless de la présentation en MP4.
 *
 * Lance le serveur Vite de Motion Canvas, ouvre l'éditeur avec `?render`
 * dans Chromium (Playwright) et attend que l'exporteur FFmpeg ait terminé.
 * Résultat : output/vinzworld-chat.mp4
 *
 * Variables d'environnement :
 *   CHROMIUM_PATH  chemin d'un Chromium à utiliser à la place de celui de Playwright
 *   RENDER_PORT    port du serveur Vite (défaut : 9123)
 */
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createServer} from 'vite';

const port = Number(process.env.RENDER_PORT ?? 9123);
const TIMEOUT_MS = 30 * 60 * 1000;

const server = await createServer({server: {port, strictPort: true}, logLevel: 'warn'});
await server.listen();

async function launch() {
  const candidates = [process.env.CHROMIUM_PATH, undefined, '/usr/bin/chromium', '/usr/bin/google-chrome'];
  let lastError;
  for (const executablePath of candidates) {
    if (executablePath && !existsSync(executablePath)) continue;
    try {
      return await chromium.launch({executablePath, args: ['--disable-background-timer-throttling']});
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError;
}

const browser = await launch();
const page = await browser.newPage({viewport: {width: 1600, height: 900}});
const started = Date.now();

const done = new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Rendu trop long (timeout).')), TIMEOUT_MS);
  page.on('pageerror', e => console.error('[page error]', e.message));
  page.on('console', msg => {
    if (msg.type() === 'error') console.error('[console]', msg.text());
  });
  page.on('websocket', ws => {
    ws.on('framereceived', ({payload}) => {
      const text = typeof payload === 'string' ? payload : payload.toString();
      if (!text.includes('motion-canvas/ffmpeg-ack')) return;
      const msg = JSON.parse(text);
      const ack = msg.data ?? {};
      if (ack.status === 'error') {
        clearTimeout(timer);
        reject(new Error(`FFmpeg : ${ack.message}`));
      } else if (ack.method === 'end') {
        clearTimeout(timer);
        resolve();
      }
    });
  });
});

const progress = setInterval(() => {
  const s = ((Date.now() - started) / 1000).toFixed(0);
  process.stdout.write(`\rRendu en cours… ${s} s`);
}, 2000);

await page.goto(`http://localhost:${port}/?render`);

try {
  await done;
  clearInterval(progress);
  console.log(`\nTerminé en ${((Date.now() - started) / 1000).toFixed(1)} s → output/vinzworld-chat.mp4`);
} catch (e) {
  clearInterval(progress);
  console.error(`\n${e.message}`);
  process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
