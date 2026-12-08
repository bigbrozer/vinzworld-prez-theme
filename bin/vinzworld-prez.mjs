#!/usr/bin/env node
/**
 * CLI du thème VinzWorld.
 *
 *   vinzworld-prez render   Rend la présentation du dossier courant en MP4.
 *
 * `render` lance le serveur Vite du projet (dossier courant), ouvre l'éditeur
 * Motion Canvas avec `?render` dans Chromium (Playwright) et attend que
 * l'exporteur FFmpeg ait terminé. Résultat : output/<nom du projet>.mp4
 *
 * Variables d'environnement :
 *   CHROMIUM_PATH  chemin d'un Chromium à utiliser à la place de celui de Playwright
 *   RENDER_PORT    port du serveur Vite (défaut : 9123)
 */
import {existsSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';
import {chromium} from 'playwright-core';
import {createServer} from 'vite';

const USAGE = 'Usage : vinzworld-prez render';

async function launchBrowser() {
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

/** Fichiers vidéo de output/ modifiés depuis `since`. */
function renderedFiles(root, since) {
  const dir = join(root, 'output');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter(f => f.endsWith('.mp4'))
    .map(f => join(dir, f))
    .filter(f => statSync(f).mtimeMs >= since)
    .map(f => relative(root, f));
}

async function render() {
  const root = process.cwd();
  const port = Number(process.env.RENDER_PORT ?? 9123);
  const timeoutMs = 30 * 60 * 1000;

  const server = await createServer({root, server: {port, strictPort: true}, logLevel: 'warn'});
  await server.listen();

  const browser = await launchBrowser();
  const page = await browser.newPage({viewport: {width: 1600, height: 900}});
  const started = Date.now();

  const done = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Rendu trop long (timeout).')), timeoutMs);
    page.on('pageerror', e => console.error('[page error]', e.message));
    page.on('console', msg => {
      if (msg.type() === 'error') console.error('[console]', msg.text());
    });
    page.on('websocket', ws => {
      ws.on('framereceived', ({payload}) => {
        const text = typeof payload === 'string' ? payload : payload.toString();
        if (!text.includes('motion-canvas/ffmpeg-ack')) return;
        const ack = JSON.parse(text).data ?? {};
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
    const files = renderedFiles(root, started);
    const where = files.length ? files.join(', ') : 'output/';
    console.log(`\nTerminé en ${((Date.now() - started) / 1000).toFixed(1)} s → ${where}`);
  } catch (e) {
    clearInterval(progress);
    console.error(`\n${e.message}`);
    process.exitCode = 1;
  } finally {
    await browser.close();
    await server.close();
  }
}

const [command] = process.argv.slice(2);
switch (command) {
  case 'render':
    await render();
    break;
  case undefined:
  case '-h':
  case '--help':
    console.log(USAGE);
    break;
  default:
    console.error(`Commande inconnue : ${command}\n${USAGE}`);
    process.exitCode = 1;
}
