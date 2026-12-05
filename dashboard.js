const drawer = document.getElementById('demo-drawer');
const drawerTitle = document.getElementById('drawer-title');
const drawerBody = document.getElementById('drawer-body');
const drawerClose = document.getElementById('drawer-close');
const statusDateEl = document.getElementById('status-date');

function formatDateDDMMYYYY(daysAgo = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

if (statusDateEl) {
  statusDateEl.textContent = formatDateDDMMYYYY(0);
}

function openDrawer(title, htmlContent) {
  drawerTitle.textContent = title;
  drawerBody.innerHTML = htmlContent;
  drawer.removeAttribute('hidden');
  drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

drawerClose.addEventListener('click', () => {
  drawer.setAttribute('hidden', '');
});

document.getElementById('btn-last-10').addEventListener('click', () => {
  openDrawer(
    'Last 10 Transactions (Demo Sample)',
    `<table class="mini-tx-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Narration</th>
          <th>Type</th>
          <th>Amount (INR)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>${formatDateDDMMYYYY(0)}</td><td>NEFT Settlement — Demo Vendor A</td><td>DR</td><td>1,25,000.00</td></tr>
        <tr><td>${formatDateDDMMYYYY(1)}</td><td>RTGS Receipt — Demo Client Corp</td><td>CR</td><td>18,50,000.00</td></tr>
        <tr><td>${formatDateDDMMYYYY(2)}</td><td>Bulk Salary Payout Batch #104</td><td>DR</td><td>4,60,000.00</td></tr>
        <tr><td>${formatDateDDMMYYYY(3)}</td><td>GST Tax Payment — Demo Portal</td><td>DR</td><td>2,15,400.00</td></tr>
      </tbody>
    </table>`
  );
});

document.getElementById('btn-detailed-stmt').addEventListener('click', () => {
  openDrawer(
    'Detailed Statement (Demo)',
    'Account <strong>1316351099228</strong> statement preview is active in demo mode only. No live banking data is connected.'
  );
});

document.getElementById('btn-add-funds').addEventListener('click', () => {
  openDrawer(
    'Add Funds (Demo)',
    'Fund transfer & RTGS/NEFT collection modules are simulated in this front-end demonstration.'
  );
});

document.getElementById('btn-cheque-ok').addEventListener('click', () => {
  openDrawer(
    'Cheque Status Inquiry (Demo)',
    'Demo status: All issued corporate cheque leaves are active with 0 pending clearances.'
  );
});

document.getElementById('btn-download-ok').addEventListener('click', () => {
  openDrawer(
    'Download Details As PDF (Demo)',
    'PDF export preview triggered for Corporate Account <strong>1316351099228</strong> (simulated demo only).'
  );
});

document.getElementById('bell-btn').addEventListener('click', () => {
  openDrawer('Notifications', 'You have <strong>0</strong> unread alerts in this YOYO Bank demo session.');
});

document.getElementById('watch-demo-tab').addEventListener('click', () => {
  openDrawer(
    'Watch Demo',
    'Welcome to the YOYO Bank Corporate Internet Banking interface walkthrough. Use the top menu, sidebar, or action buttons to preview demo views.'
  );
});

document.getElementById('apply-online-btn').addEventListener('click', () => {
  openDrawer(
    'Apply Online (Demo)',
    'Select any offer card below (Credit Card, Personal Loan, Home Loan, Auto Loan) to preview the demo application flow.'
  );
});

document.getElementById('ask-yopal-btn').addEventListener('click', () => {
  openDrawer(
    'Ask YoPal — Virtual Assistant (Demo)',
    'Hi! I am <strong>YoPal</strong>. This is a fictional YOYO Bank front-end demonstration. Click <strong>LOG OUT</strong> anytime to return to the login screen.'
  );
});

document.querySelectorAll('[data-demo]').forEach((el) => {
  el.addEventListener('click', (event) => {
    event.preventDefault();
    const label = el.getAttribute('data-demo');
    if (el.classList.contains('nav-item')) {
      document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
      el.classList.add('active');
    }
    openDrawer(label, `Demo section: <strong>${label}</strong> preview selected.`);
  });
});

document.querySelectorAll('[data-offer]').forEach((el) => {
  el.addEventListener('click', (event) => {
    event.preventDefault();
    const offer = el.getAttribute('data-offer');
    openDrawer(
      offer,
      `Demo offer preview for <strong>${offer}</strong>. No personal or financial application is submitted.`
    );
  });
});
