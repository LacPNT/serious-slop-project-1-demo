const root = document.querySelector('#app-root');
const toast = document.querySelector('#toast');
const storageKey = 'orbit-cloud-preview-v1';
const plans = {
  starter: { name: 'Nano', cpu: '1 vCPU', memory: '1 GB RAM', disk: '25 GB NVMe', price: 5 },
  builder: { name: 'Builder', cpu: '2 vCPU', memory: '4 GB RAM', disk: '80 GB NVMe', price: 12 },
  studio: { name: 'Studio', cpu: '4 vCPU', memory: '8 GB RAM', disk: '160 GB NVMe', price: 24 },
};

const seed = {
  servers: [
    { id: 'orb-48291', name: 'production-api', plan: 'builder', region: 'Singapore · Demo', image: 'Ubuntu 24.04', ip: '203.0.113.42', status: 'running', created: 'Dec 12, 2026' },
    { id: 'orb-71804', name: 'staging-box', plan: 'starter', region: 'Frankfurt · Demo', image: 'Debian 13', ip: '203.0.113.57', status: 'stopped', created: 'Dec 04, 2026' },
  ],
  tickets: [],
};

let data = loadData();
let toastTimer;

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.servers) && Array.isArray(saved.tickets)) return saved;
  } catch (error) {
    console.warn('Preview data could not be loaded.', error);
  }
  return structuredClone(seed);
}

function saveData() {
  try { localStorage.setItem(storageKey, JSON.stringify(data)); }
  catch (error) { console.warn('Preview data could not be saved.', error); }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function currentRoute() {
  return (window.location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
}

function brand(className = '') {
  return `<a class="brand ${className}" href="#home" aria-label="Orbit Cloud home"><span class="brand-mark">◌</span><span>orbit cloud<small>cloud, in orbit</small></span></a>`;
}

function demoRibbon() {
  return `<div class="demo-ribbon"><span>●</span> PRODUCT PREVIEW — servers, prices, status and account actions use sample data. No live infrastructure or payments.</div>`;
}

function publicHeader(active = '') {
  return `${demoRibbon()}<header class="site-header"><div class="container site-header-inner">${brand()}<nav class="nav-links" id="public-nav" aria-label="Main navigation"><a href="#plans" ${active === 'plans' ? 'aria-current="page"' : ''}>Plans</a><a href="#docs" ${active === 'docs' ? 'aria-current="page"' : ''}>Documentation</a><a href="#status" ${active === 'status' ? 'aria-current="page"' : ''}>Status</a><a href="#overview">Customer panel</a></nav><div class="nav-actions"><a class="nav-login" href="#login">Sign in</a><a class="button button-sm" href="#create">Explore the demo <span aria-hidden="true">↗</span></a><button class="menu-toggle" type="button" data-action="toggle-menu" aria-label="Open navigation" aria-expanded="false" aria-controls="public-nav">☰</button></div></div></header>`;
}

function footer() {
  return `<footer class="footer"><div class="container"><div class="footer-main"><div class="footer-about">${brand()}<p>A considered control panel concept for teams building on cloud servers. This preview does not provision real infrastructure.</p></div><div class="footer-col"><h3>Explore</h3><a href="#plans">Plans</a><a href="#overview">Customer panel</a><a href="#status">Service status</a></div><div class="footer-col"><h3>Resources</h3><a href="#docs">Documentation</a><a href="#docs">SSH guide</a><a href="#docs">Network basics</a></div><div class="footer-col"><h3>Account</h3><a href="#login">Sign in</a><a href="#billing">Billing preview</a><a href="#support">Support</a></div></div><div class="footer-bottom"><span>© 2026 Orbit Cloud · Interactive concept</span><span>DEMO DATA · PROVIDER INTEGRATION NOT CONNECTED</span></div></div></footer>`;
}

function miniBars() {
  return [27, 42, 36, 55, 43, 62, 45, 51, 36, 68, 47, 78, 58, 65, 48, 83, 61, 73, 55, 88, 69, 76, 60, 92].map((height) => `<span style="height:${height}%"></span>`).join('');
}

function planCard(id, featured = false) {
  const plan = plans[id];
  return `<article class="plan-card ${featured ? 'featured' : ''}">${featured ? '<span class="plan-badge">Popular demo</span>' : ''}<h3 class="plan-name">${plan.name}</h3><p class="plan-desc">A ${id === 'starter' ? 'small personal' : id === 'builder' ? 'balanced development' : 'roomier application'} server shape.</p><p class="plan-price">$${plan.price}<small> / month</small></p><p class="sample-label">Illustrative preview price</p><ul class="spec-list"><li><span>Compute</span><b>${plan.cpu}</b></li><li><span>Memory</span><b>${plan.memory}</b></li><li><span>Storage</span><b>${plan.disk}</b></li></ul><a class="button ${featured ? '' : 'button-outline'}" href="#create?plan=${id}">Configure demo <span aria-hidden="true">→</span></a></article>`;
}

function homePage() {
  return `${publicHeader('')}<main id="main"><section class="hero"><div class="container hero-grid"><div><span class="eyebrow eyebrow-light">A calmer cloud control panel</span><h1>Your next server, <em>minus the ceremony.</em></h1><p class="hero-copy">Choose a server shape, keep an eye on the essentials, and manage the day-to-day from one clear place. Start with the preview and see the customer flow end to end.</p><div class="hero-buttons"><a class="button" href="#plans">Explore sample plans <span aria-hidden="true">↗</span></a><a class="button button-outline" href="#overview">Open customer panel <span aria-hidden="true">→</span></a></div><div class="hero-footnote"><span>VPS product concept</span><span>Sample data only</span><span>No provider connected</span></div></div><div class="console-card" aria-label="Preview of a server dashboard"><div class="console-top"><div><div class="console-title">Workspace overview</div><div class="console-meta">PREVIEW ENVIRONMENT · AP-SOUTHEAST</div></div><span class="live-pill">Demo running</span></div><div class="console-server"><span class="server-glyph">⌘</span><div><strong>production-api</strong><small>Ubuntu 24.04 · Singapore · Demo</small></div><span class="server-state">● RUNNING</span></div><div class="console-stats"><div class="console-stat"><small>CPU · SAMPLE</small><strong>18<span class="small">%</span></strong></div><div class="console-stat"><small>MEMORY · SAMPLE</small><strong>2.4<span class="small"> GB</span></strong></div><div class="console-stat"><small>UPTIME · SAMPLE</small><strong>12<span class="small">d</span></strong></div></div><div class="mini-chart">${miniBars()}</div><div class="chart-label"><span>CPU LOAD · ILLUSTRATIVE</span><span>LAST 24 HOURS</span></div><p class="console-note">All values shown are sample data. This preview does not connect to a cloud provider.</p></div></div></section><section class="logo-strip"><div class="container logo-strip-inner"><span class="logo-strip-label">Designed around the essentials</span><div class="capability-list"><span class="capability">SERVER LIFECYCLE</span><span class="capability">SSH ACCESS</span><span class="capability">CLEAR BILLING</span><span class="capability">ACTION HISTORY</span></div></div></section><section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Built for the whole journey</span><h2>From the first click to the daily details.</h2></div><p>A hosting product has to make buying, operating, and understanding a server feel like one connected experience.</p></div><div class="feature-grid"><article class="feature-card"><span class="feature-icon">01</span><h3>A clear path to launch</h3><p>Compare sample server shapes, choose an image and location, then review the order before it enters the demo provisioning flow.</p></article><article class="feature-card"><span class="feature-icon">02</span><h3>Useful control, with context</h3><p>Keep state, connection details, actions, and basic usage together. High-impact controls get clear labels and confirmations.</p></article><article class="feature-card"><span class="feature-icon">03</span><h3>Billing that stays visible</h3><p>Give customers a home for invoices, subscription details, payment updates, and the steps to cancel a service.</p></article></div></div></section><section class="workflow"><div class="container workflow-grid"><div class="workflow-copy"><span class="eyebrow">A dependable flow</span><h2>Every action should tell you what happens next.</h2><p>Provider and payment work often finishes asynchronously. A good panel keeps the order visible while those systems complete their work.</p><a class="text-link" href="#docs">Read the product notes <span aria-hidden="true">→</span></a></div><div class="steps"><article class="step"><span class="step-number">01</span><div><h3>Choose a shape</h3><p>Review compute, memory, storage, location, and the complete recurring price.</p></div></article><article class="step"><span class="step-number">02</span><div><h3>Confirm the order</h3><p>See what is included and what happens to the server and its data if you cancel.</p></div></article><article class="step"><span class="step-number">03</span><div><h3>Track provisioning</h3><p>Follow a server from payment confirmation through provider actions to a ready state.</p></div></article><article class="step"><span class="step-number">04</span><div><h3>Manage with confidence</h3><p>Use lifecycle controls, connection guidance, billing history, and support in one panel.</p></div></article></div></div></section><section class="section pricing-section"><div class="container"><div class="section-head"><div><span class="eyebrow">Try the configuration flow</span><h2>Three sample server shapes.</h2></div><a class="text-link" href="#plans">Compare all plans <span aria-hidden="true">→</span></a></div><div class="pricing-grid">${planCard('starter')}${planCard('builder', true)}${planCard('studio')}</div><p class="pricing-footnote">Illustrative plans and prices for this preview. Availability, taxes, bandwidth, backup policy, and real provider pricing are not configured.</p></div></section><section class="cta-band"><div class="container cta-band-inner"><div><span class="eyebrow eyebrow-light">Take a look around</span><h2>See how the customer panel fits together.</h2><p>Explore sample servers, billing history, and support flows. Changes stay in this browser as preview data.</p></div><a class="button" href="#overview">Open the demo panel <span aria-hidden="true">↗</span></a></div></section></main>${footer()}`;
}

function plansPage() {
  return `${publicHeader('plans')}<main id="main"><section class="page-hero"><div class="container"><span class="eyebrow">Sample catalog</span><h1>Choose a starting point.</h1><p>These configurations are placeholders to demonstrate a plan comparison and server configuration journey. They are not live offers.</p></div></section><section class="page-body"><div class="container"><div class="pricing-grid">${planCard('starter')}${planCard('builder', true)}${planCard('studio')}</div><p class="pricing-footnote">Sample pricing only · No checkout, server capacity, or provider availability is connected.</p><div class="faq-grid"><article class="faq-item"><h3>What does the sample price include?</h3><p>This preview does not define a real bandwidth, backup, tax, or refund policy. A live catalog needs those terms before orders are accepted.</p></article><article class="faq-item"><h3>Can I change a plan later?</h3><p>Plan changes and proration are not connected. A production service should explain any price adjustment before confirming a change.</p></article><article class="faq-item"><h3>How does provisioning work?</h3><p>The preview stores a sample server in this browser. A live product needs an authenticated provider adapter and recoverable background jobs.</p></article><article class="faq-item"><h3>Does power off stop billing?</h3><p>Not necessarily. Provider billing rules differ. The live panel should state whether compute resources continue to incur charges while powered off.</p></article></div></div></section></main>${footer()}`;
}

function docsPage() {
  return `${publicHeader('docs')}<main id="main"><section class="page-hero"><div class="container"><span class="eyebrow">Documentation preview</span><h1>Know what to do next.</h1><p>A starter knowledge base for the questions customers ask before, during, and after they create a server.</p></div></section><section class="page-body"><div class="container"><div class="info-grid"><article class="info-card"><span class="eyebrow">01 · First steps</span><h3>Connect over SSH</h3><p>Use an SSH key you control. Keep the private key on your device, verify the server address, and never paste private credentials into support chat.</p></article><article class="info-card"><span class="eyebrow">02 · Security</span><h3>Start with a safer baseline</h3><p>Update the operating system, use a non-root user where practical, restrict exposed ports, and keep recovery access documented.</p></article><article class="info-card"><span class="eyebrow">03 · Operations</span><h3>Understand server actions</h3><p>Graceful shutdown, hard power off, reboot, rebuild, and delete have different effects. Rebuild and delete can destroy data.</p></article><article class="info-card"><span class="eyebrow">04 · Billing</span><h3>Read your invoice</h3><p>Check the billing period, resource, taxes, and any optional backups or network services. Provider billing is not represented by this preview.</p></article><article class="info-card"><span class="eyebrow">05 · Recovery</span><h3>Plan for recovery</h3><p>Confirm what backups cover, how long they are retained, and whether a restore creates a new server or replaces current data.</p></article><article class="info-card"><span class="eyebrow">06 · Help</span><h3>Contact support with context</h3><p>Include the server name, approximate time, and action ID when available. Never share passwords, secret keys, or payment data.</p></article></div><div class="panel" style="margin-top:18px"><div class="panel-head"><div><h2>Research document</h2><p>Product flows, architecture, security requirements, and launch decisions.</p></div></div><div class="panel-body"><a class="text-link" href="docs/vps-hosting-website-research.md" target="_blank" rel="noreferrer">Open the VPS hosting specification <span aria-hidden="true">↗</span></a></div></div></div></section></main>${footer()}`;
}

function statusPage() {
  return `${publicHeader('status')}<main id="main"><section class="page-hero"><div class="container"><span class="eyebrow">Service status preview</span><h1>Know where things stand.</h1><p>This page demonstrates the shape of a status view. It is not connected to monitoring or an incident system.</p></div></section><section class="page-body"><div class="container"><div class="status-hero"><span class="status-icon">✓</span><div><h2>Sample systems are operational</h2><p>Illustrative status only · Last updated just now</p></div></div><div class="panel" style="margin-top:16px"><div class="panel-head"><div><h2>Systems</h2><p>Live status data is not connected.</p></div></div><div class="panel-body"><div class="service-status"><span>Customer dashboard</span><strong>Demo operational</strong></div><div class="service-status"><span>Provisioning queue</span><strong>Demo operational</strong></div><div class="service-status"><span>Billing and checkout</span><strong>Not connected</strong></div><div class="service-status"><span>Cloud provider API</span><strong>Not connected</strong></div></div></div><div class="panel" style="margin-top:16px"><div class="panel-head"><div><h2>Recent updates</h2><p>Incident history will appear here when an operations source is connected.</p></div></div><div class="panel-body"><div class="activity"><span class="activity-dot">i</span><div><strong>No real incidents to report in this preview.</strong><small>PREVIEW · SAMPLE DATA</small></div></div></div></div></div></section></main>${footer()}`;
}

function appSidebar(route) {
  const items = [['overview', '◫', 'Overview'], ['servers', '⌘', 'Servers'], ['billing', '$', 'Billing'], ['support', '?', 'Support']];
  return `<aside class="sidebar"><div class="sidebar-label">Workspace</div><nav class="sidebar-nav" aria-label="Customer panel">${items.map(([key, glyph, label]) => `<a class="sidebar-link" href="#${key}" ${route === key ? 'aria-current="page"' : ''}><span class="sidebar-glyph">${glyph}</span>${label}</a>`).join('')}</nav><div class="sidebar-label">Resources</div><nav class="sidebar-nav"><a class="sidebar-link" href="#docs"><span class="sidebar-glyph">↗</span>Documentation</a><a class="sidebar-link" href="#status"><span class="sidebar-glyph">●</span>System status</a></nav><div class="sidebar-help"><strong>Need a hand?</strong><p>Support is a demo flow here. Your sample tickets stay in this browser.</p><a href="#support">Open support →</a></div></aside>`;
}

function appShell(route, content) {
  return `${demoRibbon()}<div class="app-page"><header class="app-topbar">${brand('app-brand')}<div class="app-top-right"><span class="mono">PREVIEW ACCOUNT</span><span class="avatar" aria-label="Demo account">AC</span></div></header><div class="app-layout">${appSidebar(route)}<main class="app-main" id="main"><div class="app-main-inner"><div class="demo-callout"><strong>Preview mode:</strong> sample servers and invoices are stored in this browser. Authentication, billing, monitoring, and cloud operations are not connected.</div>${content}</div></main></div></div>`;
}

function appHeading(kicker, title, subtitle, action = '') {
  return `<div class="app-heading"><div><div class="app-kicker">${kicker}</div><h1>${title}</h1><p>${subtitle}</p></div>${action}</div>`;
}

function serverCountText() { return `${data.servers.length} sample server${data.servers.length === 1 ? '' : 's'} in this workspace`; }

function statusClass(status) {
  if (status === 'running') return '';
  if (status === 'stopped') return 'stopped';
  return 'pending';
}

function statusText(status) {
  return ({ running: 'Running', stopped: 'Stopped', provisioning: 'Provisioning', restarting: 'Restarting', rebuilding: 'Rebuilding' })[status] || escapeHtml(status);
}

function serverGlyph() { return '<span class="server-glyph" aria-hidden="true">⌘</span>'; }

function serverRow(server) {
  const plan = plans[server.plan] || plans.starter;
  return `<div class="server-row"><div class="server-identity">${serverGlyph()}<div><strong>${escapeHtml(server.name)}</strong><small>${escapeHtml(server.id)} · ${escapeHtml(server.image)}</small></div></div><div class="row-meta"><small>Location</small><span>${escapeHtml(server.region)}</span></div><div class="row-meta"><small>Plan</small><span>${escapeHtml(plan.name)} · ${escapeHtml(plan.cpu)}</span></div><span class="status-badge ${statusClass(server.status)}">${statusText(server.status)}</span></div>`;
}

function activityContent() {
  const items = [
    { label: 'Server list loaded', meta: 'JUST NOW · PREVIEW' },
    { label: 'Billing portal is not connected', meta: 'DEMO STATE' },
    { label: 'Cloud provider connection pending', meta: 'SETUP REQUIRED' },
  ];
  return items.map((item, index) => `<div class="activity"><span class="activity-dot">${index === 0 ? '✓' : '·'}</span><div><strong>${item.label}</strong><small>${item.meta}</small></div></div>`).join('');
}

function overviewPage() {
  const running = data.servers.filter((server) => server.status === 'running').length;
  const serverRows = data.servers.slice(0, 4).map(serverRow).join('');
  const recent = data.servers.length ? `<div class="panel-body">${serverRows}<a class="text-link" href="#servers">View all servers <span aria-hidden="true">→</span></a></div>` : `<div class="empty-state"><span class="server-glyph">⌘</span><h3>No servers yet</h3><p>Configure a sample server to see how a new order appears in the panel.</p><a class="button button-sm" href="#create">Configure a server</a></div>`;
  const content = `${appHeading('Workspace / overview', 'Welcome back, Alex.', serverCountText(), '<a class="button button-sm" href="#create">＋ Create server</a>')}<div class="stat-grid"><article class="stat-card"><small>Servers</small><strong>${data.servers.length}</strong><span>Across your workspace</span></article><article class="stat-card"><small>Running</small><strong>${running}</strong><span>Sample provider state</span></article><article class="stat-card"><small>Monthly estimate</small><strong>$${data.servers.reduce((total, server) => total + (plans[server.plan]?.price || 0), 0)}</strong><span>Illustrative plan total</span></article><article class="stat-card"><small>Open tickets</small><strong>${data.tickets.filter((ticket) => ticket.status === 'Open').length}</strong><span>Preview support queue</span></article></div><div class="dash-grid"><section class="panel"><div class="panel-head"><div><h2>Your servers</h2><p>Provider state is simulated for this preview.</p></div><a class="text-link" href="#servers">View all →</a></div>${recent}</section><div style="display:grid;gap:13px"><section class="panel"><div class="panel-head"><div><h2>Quick actions</h2><p>Continue exploring the product.</p></div></div><div class="panel-body"><div class="quick-grid"><a class="quick-action" href="#create"><b>＋ New server</b><span>CONFIGURE →</span></a><a class="quick-action" href="#billing"><b>▤ Invoices</b><span>VIEW BILLING →</span></a><a class="quick-action" href="#support"><b>？ Get help</b><span>OPEN SUPPORT →</span></a><a class="quick-action" href="#docs"><b>↗ Guides</b><span>READ DOCS →</span></a></div></div></section><section class="panel"><div class="panel-head"><div><h2>Recent activity</h2><p>Workspace events</p></div></div><div class="panel-body"><div class="activity-list">${activityContent()}</div></div></section></div></div>`;
  return appShell('overview', content);
}

function serverCard(server) {
  const plan = plans[server.plan] || plans.starter;
  const busy = ['provisioning', 'restarting', 'rebuilding'].includes(server.status);
  const controls = server.status === 'running'
    ? `<button class="button button-quiet" type="button" data-action="server-action" data-server="${escapeHtml(server.id)}" data-command="reboot" ${busy ? 'disabled' : ''}>↻ Reboot</button><button class="button button-quiet" type="button" data-action="server-action" data-server="${escapeHtml(server.id)}" data-command="stop" ${busy ? 'disabled' : ''}>Ⅱ Power off</button>`
    : server.status === 'stopped'
      ? `<button class="button button-quiet" type="button" data-action="server-action" data-server="${escapeHtml(server.id)}" data-command="start">▶ Power on</button>`
      : `<button class="button button-quiet" type="button" disabled>◷ ${statusText(server.status)}</button>`;
  return `<article class="server-card"><div class="server-card-top"><div class="server-card-main">${serverGlyph()}<div><h2>${escapeHtml(server.name)}</h2><p>${escapeHtml(server.id)} · ${escapeHtml(server.image)}</p></div></div><span class="status-badge ${statusClass(server.status)}">${statusText(server.status)}</span></div><div class="server-details"><div><small>Public IP · sample</small><b class="mono">${escapeHtml(server.ip)}</b></div><div><small>Location</small><b>${escapeHtml(server.region)}</b></div><div><small>Configuration</small><b>${escapeHtml(plan.cpu)} / ${escapeHtml(plan.memory)}</b></div><div><small>Created</small><b>${escapeHtml(server.created)}</b></div></div><div class="server-actions">${controls}<button class="button button-quiet" type="button" data-action="server-action" data-server="${escapeHtml(server.id)}" data-command="rebuild" ${busy ? 'disabled' : ''}>⟳ Rebuild</button><button class="button button-danger" type="button" data-action="server-action" data-server="${escapeHtml(server.id)}" data-command="delete" ${busy ? 'disabled' : ''}>Delete</button></div></article>`;
}

function serversPage() {
  const list = data.servers.length ? `<div class="server-list">${data.servers.map(serverCard).join('')}</div>` : `<section class="panel"><div class="empty-state"><span class="server-glyph">⌘</span><h3>Your server list is empty</h3><p>Create a sample server to explore its detail card and lifecycle controls.</p><a class="button button-sm" href="#create">Create a server</a></div></section>`;
  return appShell('servers', `${appHeading('Workspace / compute', 'Servers', serverCountText(), '<a class="button button-sm" href="#create">＋ Create server</a>')}${list}<p class="small muted" style="margin-top:14px">Power, reboot, rebuild, and delete actions change local preview data only. Rebuild and delete ask for confirmation.</p>`);
}

function billingPage() {
  const invoices = [
    ['INV-DEMO-1042', 'Dec 01, 2026', '$17.00', 'Paid'],
    ['INV-DEMO-0984', 'Nov 01, 2026', '$17.00', 'Paid'],
    ['INV-DEMO-0921', 'Oct 01, 2026', '$12.00', 'Paid'],
  ];
  return appShell('billing', `${appHeading('Workspace / finance', 'Billing', 'Sample invoices and plan totals for the preview.', '<button class="button button-sm" type="button" data-action="demo-billing">Manage payment method</button>')}<div class="stat-grid"><article class="stat-card"><small>Next estimated total</small><strong>$${data.servers.reduce((sum, server) => sum + (plans[server.plan]?.price || 0), 0)}<span class="small"> / mo</span></strong><span>Sample plan rates only</span></article><article class="stat-card"><small>Payment method</small><strong>•••• 4242</strong><span>Demo placeholder · no card stored</span></article><article class="stat-card"><small>Billing cadence</small><strong>Monthly</strong><span>Illustrative schedule</span></article><article class="stat-card"><small>Account standing</small><strong>Good</strong><span>Sample account status</span></article></div><section class="panel"><div class="panel-head"><div><h2>Invoice history</h2><p>Example invoice rows; no payment processor is connected.</p></div><span class="status-badge">Sample</span></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Invoice</th><th>Date</th><th>Amount</th><th>Status</th><th>Receipt</th></tr></thead><tbody>${invoices.map(([id, date, amount, status]) => `<tr><td>${id}</td><td>${date}</td><td>${amount}</td><td><span class="status-badge">${status}</span></td><td><button class="text-link" type="button" data-action="demo-billing">View receipt ↗</button></td></tr>`).join('')}</tbody></table></div></section><p class="small muted" style="margin-top:13px">Live billing must use verified payment-provider events. This preview does not accept or store payment details.</p>`);
}

function ticketList() {
  if (!data.tickets.length) return `<div class="empty-state"><span class="server-glyph">?</span><h3>No sample tickets yet</h3><p>Use the form to add a preview ticket. It will be saved in this browser only.</p></div>`;
  return `<div class="panel-body">${data.tickets.map((ticket) => `<article class="ticket"><div><h3>${escapeHtml(ticket.subject)}</h3><p>${escapeHtml(ticket.id)} · ${escapeHtml(ticket.created)} · ${escapeHtml(ticket.category)}</p></div><span class="status-badge ${ticket.status === 'Open' ? 'pending' : ''}">${escapeHtml(ticket.status)}</span></article>`).join('')}</div>`;
}

function supportPage() {
  return appShell('support', `${appHeading('Workspace / help', 'Support', 'Create a local preview ticket or review sample support activity.')}<div class="dash-grid"><section class="panel"><div class="panel-head"><div><h2>New support ticket</h2><p>Do not include passwords, private keys, or payment details.</p></div></div><div class="panel-body"><form id="ticket-form"><div class="form-grid"><div class="field"><label for="ticket-category">Category</label><select id="ticket-category" name="category"><option>Server operations</option><option>Billing question</option><option>Account access</option><option>Other</option></select></div><div class="field"><label for="ticket-server">Related server</label><select id="ticket-server" name="server"><option value="">No specific server</option>${data.servers.map((server) => `<option>${escapeHtml(server.name)}</option>`).join('')}</select></div><div class="field full"><label for="ticket-subject">Subject</label><input id="ticket-subject" name="subject" required maxlength="90" placeholder="What do you need help with?" /></div><div class="field full"><label for="ticket-message">Details</label><textarea id="ticket-message" name="message" required maxlength="1500" placeholder="Share the steps and any non-sensitive error message."></textarea><span class="field-help">Preview mode stores this ticket in your browser. It is not sent to a support team.</span></div></div><div class="form-footer"><span class="small muted">A real service would send this to its support system.</span><button class="button button-sm" type="submit">Create sample ticket</button></div></form></div></section><section class="panel"><div class="panel-head"><div><h2>Your tickets</h2><p>${data.tickets.length} sample ticket${data.tickets.length === 1 ? '' : 's'}</p></div></div>${ticketList()}</section></div>`);
}

function createPage() {
  const selected = new URLSearchParams(window.location.hash.split('?')[1] || '').get('plan');
  const chosen = Object.hasOwn(plans, selected) ? selected : 'builder';
  const planOptions = Object.entries(plans).map(([id, plan]) => `<option value="${id}" ${id === chosen ? 'selected' : ''}>${plan.name} · ${plan.cpu} · ${plan.memory} · $${plan.price}/mo sample</option>`).join('');
  return appShell('servers', `${appHeading('Workspace / new server', 'Configure a server', 'Choose a sample shape and see how an order would enter the provisioning flow.')}<section class="panel"><div class="panel-head"><div><h2>Server configuration</h2><p>All options and prices are illustrative. No checkout or cloud provider is connected.</p></div><span class="status-badge pending">Preview</span></div><div class="panel-body"><form id="create-server-form"><div class="form-grid"><div class="field full"><label for="server-name">Server name</label><input id="server-name" name="name" required maxlength="40" pattern="[A-Za-z0-9][A-Za-z0-9\\-]*" placeholder="e.g. my-app-server" /><span class="field-help">Letters, numbers, and hyphens. This name is only saved in this browser.</span></div><div class="field"><label for="server-plan">Server shape</label><select id="server-plan" name="plan">${planOptions}</select></div><div class="field"><label for="server-region">Location</label><select id="server-region" name="region"><option>Singapore · Demo</option><option>Frankfurt · Demo</option><option>New York · Demo</option></select><span class="field-help">Demo locations; provider availability is not checked.</span></div><div class="field"><label for="server-image">Operating system</label><select id="server-image" name="image"><option>Ubuntu 24.04</option><option>Debian 13</option><option>Rocky Linux 9</option></select></div><div class="field"><label for="server-access">Access method</label><select id="server-access" name="access"><option>SSH key (recommended)</option><option>Configure later</option></select><span class="field-help">No key is collected in this preview.</span></div></div><div class="form-footer"><div class="order-summary"><span>Sample monthly price</span><strong id="order-price">$${plans[chosen].price}.00</strong><span>Payment</span><strong>Not connected</strong></div><button class="button" type="submit">Create sample server <span aria-hidden="true">→</span></button></div></form></div></section><div class="faq-item" style="margin-top:13px"><h3>Before a real order is accepted</h3><p>A live service must show taxes and recurring charges, confirm the acceptable-use and cancellation terms, verify payment on the server, and recover safely when provider provisioning fails.</p></div>`);
}

function loginPage() {
  return `${demoRibbon()}<main class="login-wrap" id="main"><section class="login-card">${brand()}<span class="eyebrow" style="margin-top:28px">Customer panel preview</span><h1>Welcome back.</h1><p>Authentication is not connected in this product preview. Open the sample panel to explore the customer experience.</p><div class="field"><label for="email-preview">Email address</label><input id="email-preview" type="email" placeholder="you@example.com" autocomplete="email" /></div><button class="button" type="button" data-action="demo-login">Continue to sign in <span aria-hidden="true">→</span></button><a class="login-back" href="#overview">Continue to preview dashboard →</a><br /><a class="login-back" href="#home">← Back to home</a></section></main>`;
}

function notFoundPage() {
  return `${publicHeader()}<main class="route-404" id="main"><span class="eyebrow">Page not found</span><h1>That route is not in this preview.</h1><p><a class="button" href="#home">Return home</a></p></main>${footer()}`;
}

function render() {
  const route = currentRoute();
  const routes = {
    home: homePage,
    plans: plansPage,
    docs: docsPage,
    status: statusPage,
    overview: overviewPage,
    servers: serversPage,
    billing: billingPage,
    support: supportPage,
    create: createPage,
    login: loginPage,
  };
  root.innerHTML = (routes[route] || notFoundPage)();
  document.title = `${({ home: 'Compute, made clear', plans: 'Sample plans', docs: 'Documentation', status: 'Service status', overview: 'Overview', servers: 'Servers', billing: 'Billing', support: 'Support', create: 'Configure a server', login: 'Sign in' })[route] || 'Page not found'} · Orbit Cloud`;
  const priceInput = document.querySelector('#server-plan');
  if (priceInput) priceInput.addEventListener('change', () => {
    document.querySelector('#order-price').textContent = `$${plans[priceInput.value].price}.00`;
  });
}

function refreshIfVisible(routes) {
  if (routes.includes(currentRoute())) render();
}

function updateServerState(server, status, message) {
  server.status = status;
  saveData();
  refreshIfVisible(['overview', 'servers']);
  if (message) showToast(message);
}

function simulateAction(id, command) {
  const server = data.servers.find((item) => item.id === id);
  if (!server) return;
  const confirmations = {
    rebuild: `Rebuild ${server.name}? This demo will simulate replacing its disk. A real rebuild can permanently destroy data.`,
    delete: `Delete ${server.name}? This demo removes it from browser storage. A real deletion may be permanent and stop future compute charges.`,
  };
  if (confirmations[command] && !window.confirm(confirmations[command])) return;
  if (command === 'delete') {
    data.servers = data.servers.filter((item) => item.id !== id);
    saveData();
    render();
    showToast('Sample server removed from this browser. No provider action was sent.');
    return;
  }
  if (command === 'stop') {
    updateServerState(server, 'stopped', 'Sample server powered off. This does not change a real server or stop a real bill.');
    return;
  }
  if (command === 'start') {
    updateServerState(server, 'provisioning', 'Simulating a power-on action…');
    setTimeout(() => updateServerState(server, 'running', 'Sample server is running. This was a local preview action.'), 1400);
    return;
  }
  if (command === 'reboot' || command === 'rebuild') {
    updateServerState(server, command === 'reboot' ? 'restarting' : 'rebuilding', `Simulating ${command}…`);
    setTimeout(() => updateServerState(server, 'running', `Sample ${command} completed. No provider action was sent.`), 1600);
  }
}

document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]');
  if (!action) return;
  const type = action.dataset.action;
  if (type === 'toggle-menu') {
    const nav = document.querySelector('#public-nav');
    const open = nav.classList.toggle('is-open');
    action.setAttribute('aria-expanded', String(open));
    action.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  if (type === 'server-action') simulateAction(action.dataset.server, action.dataset.command);
  if (type === 'demo-login') showToast('Authentication is not connected. Use “Continue to preview dashboard” to explore sample data.');
  if (type === 'demo-billing') showToast('Billing is not connected. No payment details are collected or changed.');
});

document.addEventListener('submit', (event) => {
  if (event.target.id === 'create-server-form') {
    event.preventDefault();
    const form = new FormData(event.target);
    const planId = String(form.get('plan'));
    const name = String(form.get('name')).trim();
    const id = `orb-${Math.floor(10000 + Math.random() * 89999)}`;
    const server = { id, name, plan: plans[planId] ? planId : 'builder', region: String(form.get('region')), image: String(form.get('image')), ip: 'Provisioning…', status: 'provisioning', created: new Intl.DateTimeFormat('en', { month: 'short', day: '2-digit', year: 'numeric' }).format(new Date()) };
    data.servers.unshift(server);
    saveData();
    window.location.hash = '#overview';
    setTimeout(() => {
      const savedServer = data.servers.find((item) => item.id === id);
      if (!savedServer) return;
      const used = new Set(data.servers.map((item) => item.ip));
      savedServer.ip = used.has('203.0.113.83') ? '203.0.113.84' : '203.0.113.83';
      savedServer.status = 'running';
      saveData();
      refreshIfVisible(['overview', 'servers']);
      showToast('Sample server is ready. Its address is reserved for documentation examples.');
    }, 2200);
  }
  if (event.target.id === 'ticket-form') {
    event.preventDefault();
    const form = new FormData(event.target);
    const subject = String(form.get('subject')).trim();
    const message = String(form.get('message')).trim();
    if (!subject || !message) return;
    data.tickets.unshift({ id: `TKT-${Math.floor(1000 + Math.random() * 8999)}`, subject, message, category: String(form.get('category')), server: String(form.get('server') || ''), status: 'Open', created: 'Just now' });
    saveData();
    render();
    showToast('Sample ticket saved in this browser. It was not sent to a support team.');
  }
});

window.addEventListener('hashchange', render);
render();
