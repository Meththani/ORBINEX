import '@forge/bridge';
import '../../src/shared/outcome-evaluator.js';
import { createForgePlatform } from './forge-platform';
import { mountApp } from './app.js';
import './styles.css';

async function boot() {
  const root = document.getElementById('root');
  if (root) root.innerHTML = '<div class="boot-screen"><div class="boot-mark">O</div><span>Loading ORBINEX workspace…</span></div>';
  try {
    const platform = await createForgePlatform();
    mountApp(platform);
  } catch (error) {
    if (root) root.innerHTML = `<main class="boot-error"><h1>ORBINEX could not connect</h1><p>${String((error as Error)?.message || 'The Forge workspace could not be loaded.')}</p><button onclick="location.reload()">Retry</button></main>`;
  }
}

void boot();
