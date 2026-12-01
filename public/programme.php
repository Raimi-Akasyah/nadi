<?php
declare(strict_types=1);
require __DIR__ . '/../src/bootstrap.php';
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
if (!admin_signed_in()) { redirect('admin.php'); }

/**
 * Fetch a CSV from $url, parse it into an array of arrays.
 * Results are cached in $_SESSION for 5 minutes.
 */
function fetch_csv_rows(string $url): array
{
    $ttl = 300;
    $cached = $_SESSION['csv_cache'][$url] ?? null;
    if (is_array($cached) && isset($cached['ts']) && (time() - (int)$cached['ts']) < $ttl) {
        return $cached['data'];
    }

    $raw = false;

    // Try curl first (more reliable on shared hosting)
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS      => 5,
            CURLOPT_TIMEOUT        => 15,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_USERAGENT      => 'Mozilla/5.0 NADI-LMS/1.0',
        ]);
        $raw = curl_exec($ch);
        if (curl_errno($ch) || $raw === false) {
            $raw = false;
        }
        curl_close($ch);
    }

    // Fallback to file_get_contents
    if ($raw === false) {
        $context = stream_context_create([
            'http' => [
                'timeout'         => 15,
                'follow_location' => 1,
                'max_redirects'   => 5,
                'user_agent'      => 'Mozilla/5.0 NADI-LMS/1.0',
            ],
            'ssl' => ['verify_peer' => true],
        ]);
        $raw = @file_get_contents($url, false, $context);
    }

    if ($raw === false || trim($raw) === '') {
        return [];
    }

    $rows = [];
    foreach (explode("\n", str_replace(["\r\n", "\r"], "\n", $raw)) as $line) {
        if (trim($line) !== '') {
            $rows[] = str_getcsv($line);
        }
    }

    $_SESSION['csv_cache'][$url] = ['data' => $rows, 'ts' => time()];
    return $rows;
}

$dashUrl = 'https://docs.google.com/spreadsheets/d/1kZ7rpIf66C1lrvKc6Y9wP2d5eUVcZwAN5JWUaUP2moQ/gviz/tq?tqx=out:csv&sheet=Dashboard';

$allRows    = fetch_csv_rows($dashUrl);
$fetchError = $allRows === [];

$stats = [
    'total_attendance'  => '—',
    'centres_completed' => '—',
    'overall_progress'  => '—',
    'cancelled'         => '—',
];

$stateRows = [];

if (!$fetchError) {
    // Row index 5 (0-based) holds the stat values
    $statRow = $allRows[5] ?? [];
    $stats['total_attendance']  = trim((string)($statRow[0] ?? '—'));
    $stats['centres_completed'] = trim((string)($statRow[1] ?? '—'));
    $stats['overall_progress']  = trim((string)($statRow[3] ?? '—'));
    $stats['cancelled']         = trim((string)($statRow[6] ?? '—'));

    // State breakdown rows at indices 11–23
    for ($i = 11; $i <= 23; $i++) {
        $row = $allRows[$i] ?? [];
        if (empty($row) || trim((string)($row[0] ?? '')) === '') {
            continue;
        }
        $stateRows[] = [
            'state'      => trim((string)($row[0] ?? '')),
            'centres'    => trim((string)($row[1] ?? '')),
            'attendance' => trim((string)($row[2] ?? '')),
            'pct'        => trim((string)($row[3] ?? '')),
        ];
    }
}

render('programme', [
    'title'      => 'Dashboard Programme',
    'bodyClass'  => 'admin-page',
    'stats'      => $stats,
    'stateRows'  => $stateRows,
    'fetchError' => $fetchError,
]);
