<?php
session_start();
header('Content-Type: application/json');
header('Cache-Control: no-store');

if (!isset($_SESSION['traffic_auth'])) {
    http_response_code(401);
    echo json_encode(['error' => 'unauthorized']);
    exit;
}

$DB_PATH = __DIR__ . '/data/analytics.db';
if (!file_exists($DB_PATH)) {
    echo json_encode(['error' => 'no data yet']);
    exit;
}

$db = new SQLite3($DB_PATH, SQLITE3_OPEN_READONLY);
$db->busyTimeout(3000);

$range = $_GET['range'] ?? '7d';
$now = time();
switch ($range) {
    case 'today': $since = strtotime('today midnight'); break;
    case '7d':    $since = $now - 7 * 86400; break;
    case '30d':   $since = $now - 30 * 86400; break;
    case '90d':   $since = $now - 90 * 86400; break;
    case 'all':   $since = 0; break;
    default:      $since = $now - 7 * 86400;
}

$totalViews = $db->querySingle(
    "SELECT COUNT(*) FROM pageviews WHERE ts >= $since"
);
$uniqueVisitors = $db->querySingle(
    "SELECT COUNT(DISTINCT ip) FROM pageviews WHERE ts >= $since"
);

$avgDuration = $db->querySingle(
    "SELECT ROUND(AVG(duration)) FROM pageviews WHERE ts >= $since AND duration > 0"
);
$avgDuration = $avgDuration ? (int)$avgDuration : 0;

$groupBy = ($range === 'today') ? '%H:00' : '%Y-%m-%d';
$stmt = $db->prepare(
    "SELECT strftime(:fmt, ts, 'unixepoch') AS label,
            COUNT(*) AS views,
            COUNT(DISTINCT ip) AS uniques
     FROM pageviews WHERE ts >= :since
     GROUP BY label ORDER BY label"
);
$stmt->bindValue(':fmt', $groupBy, SQLITE3_TEXT);
$stmt->bindValue(':since', $since, SQLITE3_INTEGER);
$result = $stmt->execute();
$timeline = [];
while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
    $timeline[] = $row;
}

$stmt = $db->prepare(
    "SELECT country, COUNT(*) AS views, COUNT(DISTINCT ip) AS uniques
     FROM pageviews WHERE ts >= :since AND country != ''
     GROUP BY country ORDER BY views DESC LIMIT 20"
);
$stmt->bindValue(':since', $since, SQLITE3_INTEGER);
$result = $stmt->execute();
$countries = [];
while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
    $countries[] = $row;
}

$stmt = $db->prepare(
    "SELECT page, COUNT(*) AS views, ROUND(AVG(CASE WHEN duration > 0 THEN duration END)) AS avg_duration
     FROM pageviews WHERE ts >= :since
     GROUP BY page ORDER BY views DESC LIMIT 20"
);
$stmt->bindValue(':since', $since, SQLITE3_INTEGER);
$result = $stmt->execute();
$pages = [];
while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
    $pages[] = $row;
}

$stmt = $db->prepare(
    "SELECT referrer, COUNT(*) AS views
     FROM pageviews WHERE ts >= :since AND referrer != ''
     GROUP BY referrer ORDER BY views DESC LIMIT 20"
);
$stmt->bindValue(':since', $since, SQLITE3_INTEGER);
$result = $stmt->execute();
$referrers = [];
while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
    $referrers[] = $row;
}

$stmt = $db->prepare(
    "SELECT ts, page, country, referrer, screen, lang, duration, session_id
     FROM pageviews WHERE ts >= :since
     ORDER BY ts DESC LIMIT 50"
);
$stmt->bindValue(':since', $since, SQLITE3_INTEGER);
$result = $stmt->execute();
$recent = [];
while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
    $recent[] = $row;
}

$stmt = $db->prepare(
    "SELECT session_id, page, ts, duration, country
     FROM pageviews
     WHERE ts >= :since AND session_id != ''
     ORDER BY session_id, ts"
);
$stmt->bindValue(':since', $since, SQLITE3_INTEGER);
$result = $stmt->execute();

$sessionMap = [];
while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
    $sid = $row['session_id'];
    if (!isset($sessionMap[$sid])) {
        $sessionMap[$sid] = ['country' => $row['country'], 'pages' => [], 'start' => (int)$row['ts'], 'totalDuration' => 0];
    }
    $sessionMap[$sid]['pages'][] = $row['page'];
    $sessionMap[$sid]['totalDuration'] += (int)$row['duration'];
    $sessionMap[$sid]['end'] = (int)$row['ts'];
}

$sessions = [];
foreach ($sessionMap as $sid => $s) {
    $sessions[] = [
        'id'       => substr($sid, 0, 8),
        'country'  => $s['country'],
        'pages'    => $s['pages'],
        'count'    => count($s['pages']),
        'duration' => $s['totalDuration'],
        'start'    => $s['start'],
    ];
}
usort($sessions, function($a, $b) { return $b['start'] - $a['start']; });
$sessions = array_slice($sessions, 0, 30);

$db->close();

echo json_encode([
    'range'          => $range,
    'totalViews'     => (int)$totalViews,
    'uniqueVisitors' => (int)$uniqueVisitors,
    'avgDuration'    => $avgDuration,
    'timeline'       => $timeline,
    'countries'      => $countries,
    'pages'          => $pages,
    'referrers'      => $referrers,
    'recent'         => $recent,
    'sessions'       => $sessions,
], JSON_UNESCAPED_UNICODE);
