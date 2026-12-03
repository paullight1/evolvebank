import React from 'react';
import { createRoot } from 'react-dom/client';
import type { PortalBrand } from '../../../packages/banking/brand';
import { request } from './api';
import App from './App';
import './styles.css';

const root = createRoot(document.getElementById('root')!);
async function openPortal() {
  root.render(<main className="boot" role="status">Opening banking sandbox…</main>);
  try {
    const brand = await request<PortalBrand>('/brand');
    document.documentElement.style.setProperty('--green', brand.accent);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', brand.accent);
    root.render(<React.StrictMode><App brand={brand} /></React.StrictMode>);
  } catch {
    root.render(<main className="boot">
      <p role="alert">The banking sandbox could not be loaded.</p>
      <button className="button primary" onClick={openPortal}>Try again</button>
    </main>);
  }
}
void openPortal();
