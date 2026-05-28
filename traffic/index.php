<?php
session_start();

$AUTH_FILE = __DIR__ . '/data/auth.hash';
$hasPassword = file_exists($AUTH_FILE);

if ($_GET['action'] ?? '' === 'logout') {
    session_destroy();
    header('Location: /traffic/');
    exit;
}

if (!$hasPassword && $_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['new_password'])) {
    $pw = $_POST['new_password'];
    if (strlen($pw) >= 6) {
        if (!is_dir(__DIR__ . '/data')) mkdir(__DIR__ . '/data', 0755, true);
        file_put_contents($AUTH_FILE, password_hash($pw, PASSWORD_BCRYPT));
        $_SESSION['traffic_auth'] = true;
        header('Location: /traffic/');
        exit;
    }
    $setupError = 'Password must be at least 6 characters.';
}

if ($hasPassword && !isset($_SESSION['traffic_auth']) && $_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['password'])) {
    $hash = trim(file_get_contents($AUTH_FILE));
    if (password_verify($_POST['password'], $hash)) {
        $_SESSION['traffic_auth'] = true;
        header('Location: /traffic/');
        exit;
    }
    $loginError = true;
}

if (!$hasPassword):
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<title>Traffic — Setup</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;background:#090a0d;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#e0e0e0}
.login-box{background:#13151a;border:1px solid #2a2d35;border-radius:12px;padding:40px;width:360px;text-align:center}
.login-box h1{font-size:18px;font-weight:600;margin-bottom:8px;color:#fff}
.login-box p{font-size:13px;color:#888;margin-bottom:24px}
.login-box input{width:100%;padding:12px 16px;border:1px solid #2a2d35;border-radius:8px;background:#0d0e12;color:#fff;font-size:14px;outline:none;transition:border-color .2s}
.login-box input:focus{border-color:#4f8cff}
.login-box button{width:100%;padding:12px;margin-top:16px;background:#4f8cff;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;transition:background .2s}
.login-box button:hover{background:#3d7aee}
.error{color:#ff6b6b;font-size:13px;margin-top:12px}
.note{color:#666;font-size:11px;margin-top:16px}
</style>
</head>
<body>
<form class="login-box" method="POST">
  <h1>First-time Setup</h1>
  <p>Choose a password for your traffic dashboard</p>
  <input type="password" name="new_password" placeholder="Create a password (6+ chars)" autofocus required minlength="6">
  <button type="submit">Set Password</button>
  <?php if (isset($setupError)): ?><p class="error"><?= htmlspecialchars($setupError) ?></p><?php endif; ?>
  <p class="note">You'll use this to log in at coreycrooks.com/traffic</p>
</form>
</body>
</html>
<?php exit; endif; ?>

<?php if (!isset($_SESSION['traffic_auth'])): ?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<title>Traffic</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;background:#090a0d;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#e0e0e0}
.login-box{background:#13151a;border:1px solid #2a2d35;border-radius:12px;padding:40px;width:360px;text-align:center}
.login-box h1{font-size:18px;font-weight:600;margin-bottom:8px;color:#fff}
.login-box p{font-size:13px;color:#888;margin-bottom:24px}
.login-box input{width:100%;padding:12px 16px;border:1px solid #2a2d35;border-radius:8px;background:#0d0e12;color:#fff;font-size:14px;outline:none;transition:border-color .2s}
.login-box input:focus{border-color:#4f8cff}
.login-box button{width:100%;padding:12px;margin-top:16px;background:#4f8cff;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;transition:background .2s}
.login-box button:hover{background:#3d7aee}
.error{color:#ff6b6b;font-size:13px;margin-top:12px}
</style>
</head>
<body>
<form class="login-box" method="POST">
  <h1>Traffic Dashboard</h1>
  <p>Enter your password to view analytics</p>
  <input type="password" name="password" placeholder="Password" autofocus>
  <button type="submit">Sign in</button>
  <?php if (isset($loginError)): ?><p class="error">Wrong password</p><?php endif; ?>
</form>
</body>
</html>
<?php exit; endif; ?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<title>Traffic — coreycrooks.com</title>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4/dist/chart.umd.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#090a0d;color:#e0e0e0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;min-height:100vh}
a{color:#4f8cff;text-decoration:none}

.topbar{display:flex;align-items:center;justify-content:space-between;padding:16px 24px;border-bottom:1px solid #1a1d24;flex-wrap:wrap;gap:8px}
.topbar h1{font-size:16px;font-weight:600;color:#fff}
.topbar .right{display:flex;gap:12px;align-items:center}
.topbar .right a,.topbar .right span{font-size:13px;color:#888}
.topbar .right a:hover{color:#ccc}

.range-bar{display:flex;gap:8px;padding:16px 24px;flex-wrap:wrap}
.range-btn{padding:8px 16px;border-radius:6px;border:1px solid #2a2d35;background:transparent;color:#aaa;font-size:13px;cursor:pointer;transition:all .2s}
.range-btn:hover{border-color:#4f8cff;color:#fff}
.range-btn.active{background:#4f8cff;border-color:#4f8cff;color:#fff}

.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;padding:0 24px 16px}
.stat-card{background:#13151a;border:1px solid #1e2028;border-radius:10px;padding:20px}
.stat-card .label{font-size:12px;text-transform:uppercase;letter-spacing:0.5px;color:#888;margin-bottom:6px}
.stat-card .value{font-size:28px;font-weight:700;color:#fff}
.stat-card .value.sm{font-size:16px}

.charts{display:grid;grid-template-columns:2fr 1fr;gap:16px;padding:0 24px 16px}
@media(max-width:900px){.charts{grid-template-columns:1fr}}
.chart-card{background:#13151a;border:1px solid #1e2028;border-radius:10px;padding:20px}
.chart-card h2{font-size:14px;font-weight:600;color:#ccc;margin-bottom:12px}
.chart-card canvas{width:100%!important;max-height:280px}

.tables{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;padding:0 24px 24px}
.table-card{background:#13151a;border:1px solid #1e2028;border-radius:10px;padding:20px;overflow-x:auto}
.table-card h2{font-size:14px;font-weight:600;color:#ccc;margin-bottom:12px}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;color:#888;font-weight:500;padding:8px 12px;border-bottom:1px solid #1e2028}
td{padding:8px 12px;border-bottom:1px solid #13151a;color:#ccc}
tr:hover td{background:#1a1d24}
.flag{margin-right:6px}
.empty{text-align:center;color:#555;font-style:italic}
.flow-cell{white-space:nowrap}
.flow-page{display:inline-block;background:#1e2028;padding:2px 8px;border-radius:4px;font-size:12px;color:#4f8cff}
.flow-arrow{color:#555;font-size:11px;margin:0 2px}
</style>
</head>
<body>

<div class="topbar">
  <h1>Traffic — coreycrooks.com</h1>
  <div class="right">
    <span id="last-updated"></span>
    <a href="/" target="_blank">View site</a>
    <a href="?action=logout">Sign out</a>
  </div>
</div>

<div class="range-bar" id="range-bar">
  <button class="range-btn" data-range="today">Today</button>
  <button class="range-btn active" data-range="7d">7 days</button>
  <button class="range-btn" data-range="30d">30 days</button>
  <button class="range-btn" data-range="90d">90 days</button>
  <button class="range-btn" data-range="all">All time</button>
</div>

<div class="stats-grid">
  <div class="stat-card"><div class="label">Total pageviews</div><div class="value" id="stat-views">—</div></div>
  <div class="stat-card"><div class="label">Unique visitors</div><div class="value" id="stat-uniques">—</div></div>
  <div class="stat-card"><div class="label">Avg time on page</div><div class="value" id="stat-duration">—</div></div>
  <div class="stat-card"><div class="label">Top country</div><div class="value sm" id="stat-country">—</div></div>
  <div class="stat-card"><div class="label">Top page</div><div class="value sm" id="stat-page">—</div></div>
</div>

<div class="charts">
  <div class="chart-card">
    <h2>Visitors over time</h2>
    <canvas id="timeline-chart"></canvas>
  </div>
  <div class="chart-card">
    <h2>By country</h2>
    <canvas id="country-chart"></canvas>
  </div>
</div>

<div class="tables">
  <div class="table-card">
    <h2>Top pages</h2>
    <table id="pages-table"><thead><tr><th>Page</th><th>Views</th><th>Avg time</th></tr></thead><tbody></tbody></table>
  </div>
  <div class="table-card">
    <h2>Top referrers</h2>
    <table id="referrers-table"><thead><tr><th>Source</th><th>Views</th></tr></thead><tbody></tbody></table>
  </div>
  <div class="table-card">
    <h2>Countries</h2>
    <table id="countries-table"><thead><tr><th>Country</th><th>Views</th><th>Unique</th></tr></thead><tbody></tbody></table>
  </div>
  <div class="table-card">
    <h2>Recent visits</h2>
    <table id="recent-table"><thead><tr><th>Time</th><th>Page</th><th>Duration</th><th>Country</th></tr></thead><tbody></tbody></table>
  </div>
</div>

<div class="tables" style="padding-top:0">
  <div class="table-card" style="grid-column:1/-1">
    <h2>Visitor sessions</h2>
    <table id="sessions-table"><thead><tr><th>Session</th><th>Country</th><th>Pages visited</th><th>Page flow</th><th>Total time</th></tr></thead><tbody></tbody></table>
  </div>
</div>

<script>
const CN={US:'United States',GB:'United Kingdom',CA:'Canada',DE:'Germany',FR:'France',AU:'Australia',IN:'India',BR:'Brazil',JP:'Japan',NL:'Netherlands',IT:'Italy',ES:'Spain',MX:'Mexico',SE:'Sweden',KR:'South Korea',CN:'China',RU:'Russia',PL:'Poland',CH:'Switzerland',AT:'Austria',BE:'Belgium',IE:'Ireland',NZ:'New Zealand',NO:'Norway',DK:'Denmark',FI:'Finland',PT:'Portugal',CZ:'Czechia',RO:'Romania',IL:'Israel',SG:'Singapore',HK:'Hong Kong',TW:'Taiwan',PH:'Philippines',TH:'Thailand',ZA:'South Africa',AR:'Argentina',CL:'Chile',CO:'Colombia',MY:'Malaysia',ID:'Indonesia',VN:'Vietnam',UA:'Ukraine',PK:'Pakistan',NG:'Nigeria',EG:'Egypt',TR:'Turkey',SA:'Saudi Arabia',AE:'UAE',GR:'Greece',HU:'Hungary'};

function flag(c){if(!c||c.length!==2)return'';return String.fromCodePoint(...[...c.toUpperCase()].map(l=>0x1F1E6+l.charCodeAt(0)-65))}
function cname(c){return flag(c)+' '+(CN[c]||c)}
function esc(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML}
function fmtDur(s){if(!s||s<=0)return'—';s=Math.round(s);if(s<60)return s+'s';const m=Math.floor(s/60);const r=s%60;return m+'m '+r+'s'}

let tlChart=null,cChart=null,curRange='7d';
Chart.defaults.color='#888';Chart.defaults.borderColor='#1e2028';

async function load(range){
  curRange=range;
  document.querySelectorAll('.range-btn').forEach(b=>b.classList.toggle('active',b.dataset.range===range));
  let d;
  try{const r=await fetch('/traffic/api.php?range='+range);d=await r.json()}catch(e){document.getElementById('stat-views').textContent='Error';return}
  if(d.error==='no data yet'){
    document.getElementById('stat-views').textContent='0';
    document.getElementById('stat-uniques').textContent='0';
    document.getElementById('stat-duration').textContent='—';
    document.getElementById('stat-country').textContent='—';
    document.getElementById('stat-page').textContent='—';
    return;
  }

  document.getElementById('stat-views').textContent=d.totalViews.toLocaleString();
  document.getElementById('stat-uniques').textContent=d.uniqueVisitors.toLocaleString();
  document.getElementById('stat-duration').textContent=fmtDur(d.avgDuration);
  document.getElementById('stat-country').textContent=d.countries.length?cname(d.countries[0].country):'—';
  document.getElementById('stat-page').textContent=d.pages.length?d.pages[0].page:'—';
  document.getElementById('last-updated').textContent='Updated '+new Date().toLocaleTimeString();

  const labels=d.timeline.map(t=>t.label);
  const views=d.timeline.map(t=>+t.views);
  const uniques=d.timeline.map(t=>+t.uniques);

  if(tlChart)tlChart.destroy();
  tlChart=new Chart(document.getElementById('timeline-chart'),{
    type:'line',
    data:{labels,datasets:[
      {label:'Views',data:views,borderColor:'#4f8cff',backgroundColor:'rgba(79,140,255,0.08)',fill:true,tension:0.3,pointRadius:3,borderWidth:2},
      {label:'Unique',data:uniques,borderColor:'#34d399',backgroundColor:'rgba(52,211,153,0.08)',fill:true,tension:0.3,pointRadius:3,borderWidth:2}
    ]},
    options:{responsive:true,plugins:{legend:{position:'top'}},scales:{y:{beginAtZero:true,ticks:{precision:0}}}}
  });

  if(cChart)cChart.destroy();
  const tc=d.countries.slice(0,8);
  const cc=['#4f8cff','#34d399','#fbbf24','#f87171','#a78bfa','#fb923c','#38bdf8','#e879f9'];
  cChart=new Chart(document.getElementById('country-chart'),{
    type:'doughnut',
    data:{labels:tc.map(c=>cname(c.country)),datasets:[{data:tc.map(c=>+c.views),backgroundColor:cc.slice(0,tc.length),borderWidth:0}]},
    options:{responsive:true,plugins:{legend:{position:'bottom',labels:{padding:12,font:{size:11}}}}}
  });

  const pb=document.querySelector('#pages-table tbody');
  pb.innerHTML=d.pages.map(p=>`<tr><td>${esc(p.page)}</td><td>${p.views}</td><td>${fmtDur(p.avg_duration)}</td></tr>`).join('')||'<tr><td colspan="3" class="empty">No data</td></tr>';

  const rb=document.querySelector('#referrers-table tbody');
  rb.innerHTML=d.referrers.map(r=>`<tr><td>${esc(r.referrer)}</td><td>${r.views}</td></tr>`).join('')||'<tr><td colspan="2" class="empty">No referrers yet</td></tr>';

  const cb=document.querySelector('#countries-table tbody');
  cb.innerHTML=d.countries.map(c=>`<tr><td><span class="flag">${flag(c.country)}</span>${esc(CN[c.country]||c.country)}</td><td>${c.views}</td><td>${c.uniques}</td></tr>`).join('')||'<tr><td colspan="3" class="empty">No data</td></tr>';

  const rcb=document.querySelector('#recent-table tbody');
  rcb.innerHTML=d.recent.map(r=>{
    const dt=new Date(r.ts*1000);
    const t=dt.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' '+dt.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
    return`<tr><td>${t}</td><td>${esc(r.page)}</td><td>${fmtDur(r.duration)}</td><td><span class="flag">${flag(r.country)}</span>${r.country||'—'}</td></tr>`;
  }).join('')||'<tr><td colspan="4" class="empty">No visits yet</td></tr>';

  const sb=document.querySelector('#sessions-table tbody');
  sb.innerHTML=(d.sessions||[]).map(s=>{
    const dt=new Date(s.start*1000);
    const t=dt.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' '+dt.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
    const flow=s.pages.map(p=>'<span class="flow-page">'+esc(p)+'</span>').join('<span class="flow-arrow"> → </span>');
    return`<tr><td title="${esc(s.id)}">${t}</td><td><span class="flag">${flag(s.country)}</span>${s.country||'—'}</td><td>${s.count}</td><td class="flow-cell">${flow}</td><td>${fmtDur(s.duration)}</td></tr>`;
  }).join('')||'<tr><td colspan="5" class="empty">No sessions yet</td></tr>';
}

document.getElementById('range-bar').addEventListener('click',e=>{if(e.target.dataset.range)load(e.target.dataset.range)});
load('7d');
setInterval(()=>load(curRange),60000);
</script>
</body>
</html>
