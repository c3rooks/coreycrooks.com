<?php
header('Cache-Control: no-store, no-cache, must-revalidate');
header('Access-Control-Allow-Origin: https://coreycrooks.com');

$DB_PATH = __DIR__ . '/data/analytics.db';

if (!is_dir(__DIR__ . '/data')) {
    mkdir(__DIR__ . '/data', 0755, true);
}

try {
    $db = new SQLite3($DB_PATH);
    $db->busyTimeout(3000);
    $db->exec('PRAGMA journal_mode=WAL');
    $db->exec('CREATE TABLE IF NOT EXISTS pageviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ts INTEGER NOT NULL,
        page TEXT,
        referrer TEXT,
        country TEXT,
        city TEXT,
        ip TEXT,
        ua TEXT,
        screen TEXT,
        lang TEXT,
        session_id TEXT,
        duration INTEGER DEFAULT 0
    )');
    $db->exec('CREATE INDEX IF NOT EXISTS idx_ts ON pageviews(ts)');
    $db->exec('CREATE INDEX IF NOT EXISTS idx_country ON pageviews(country)');
    $db->exec('CREATE INDEX IF NOT EXISTS idx_session ON pageviews(session_id)');
} catch (Exception $e) {
    http_response_code(500);
    exit;
}

$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
$knownBots = '/bot|crawl|spider|slurp|facebookexternalhit|bingpreview|googlebot/i';
if (preg_match($knownBots, $ua)) {
    http_response_code(204);
    exit;
}

$action = $_GET['a'] ?? 'pageview';

if ($action === 'duration') {
    $sid  = substr($_GET['sid'] ?? '', 0, 64);
    $page = substr($_GET['p'] ?? '/', 0, 512);
    $dur  = min(max((int)($_GET['d'] ?? 0), 0), 7200);

    if ($sid && $dur > 0) {
        $stmt = $db->prepare(
            'UPDATE pageviews SET duration = :dur
             WHERE id = (
                SELECT id FROM pageviews
                WHERE session_id = :sid AND page = :page
                ORDER BY ts DESC LIMIT 1
             )'
        );
        $stmt->bindValue(':dur', $dur, SQLITE3_INTEGER);
        $stmt->bindValue(':sid', $sid, SQLITE3_TEXT);
        $stmt->bindValue(':page', $page, SQLITE3_TEXT);
        $stmt->execute();
    }
    $db->close();
    http_response_code(204);
    exit;
}

$ip = $_SERVER['HTTP_CF_CONNECTING_IP']
    ?? $_SERVER['HTTP_X_FORWARDED_FOR']
    ?? $_SERVER['REMOTE_ADDR']
    ?? '';
$ip = explode(',', $ip)[0];

$country = $_SERVER['HTTP_CF_IPCOUNTRY'] ?? '';
$city    = $_SERVER['HTTP_CF_IPCITY'] ?? '';
$page    = $_GET['p'] ?? '/';
$ref     = $_GET['r'] ?? '';
$screen  = $_GET['s'] ?? '';
$lang    = $_GET['l'] ?? '';
$sid     = $_GET['sid'] ?? '';

$hashed_ip = hash('sha256', $ip . date('Y-m-d'));

$stmt = $db->prepare('INSERT INTO pageviews (ts, page, referrer, country, city, ip, ua, screen, lang, session_id, duration)
    VALUES (:ts, :page, :ref, :country, :city, :ip, :ua, :screen, :lang, :sid, 0)');
$stmt->bindValue(':ts', time(), SQLITE3_INTEGER);
$stmt->bindValue(':page', substr($page, 0, 512), SQLITE3_TEXT);
$stmt->bindValue(':ref', substr($ref, 0, 512), SQLITE3_TEXT);
$stmt->bindValue(':country', substr($country, 0, 2), SQLITE3_TEXT);
$stmt->bindValue(':city', substr($city, 0, 128), SQLITE3_TEXT);
$stmt->bindValue(':ip', $hashed_ip, SQLITE3_TEXT);
$stmt->bindValue(':ua', substr($ua, 0, 512), SQLITE3_TEXT);
$stmt->bindValue(':screen', substr($screen, 0, 20), SQLITE3_TEXT);
$stmt->bindValue(':lang', substr($lang, 0, 10), SQLITE3_TEXT);
$stmt->bindValue(':sid', substr($sid, 0, 64), SQLITE3_TEXT);
$stmt->execute();

$db->close();
http_response_code(204);
