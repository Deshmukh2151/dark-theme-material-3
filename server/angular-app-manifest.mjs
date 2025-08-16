
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/dark-theme-material-3',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/dark-theme-material-3"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 63007, hash: 'de2d4a5ece23b9093af5bac953bdf019406952f3c02c55e35c73ccebe7ba0896', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17099, hash: 'c307512532c85eb33faacf5968c5256ff99e2c83f5a8b0de47e729e86260e7e2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 93572, hash: '00a78e186b0725626eaec456f0efc503e2f563844129e5fe6f93f64179319ece', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-TXYTNSKG.css': {size: 140635, hash: 'enjZi9+/acY', text: () => import('./assets-chunks/styles-TXYTNSKG_css.mjs').then(m => m.default)}
  },
};
