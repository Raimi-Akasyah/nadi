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
    // Row 0: header labels, Row 1: values
    // Col positions: 0=total_attendance, 3=centres_completed(label), 6=overall_progress, 8=centres_in_progress, 10=cancelled
    $statRow = $allRows[1] ?? [];
    $stats['total_attendance']  = trim((string)($statRow[0]  ?? '—'));
    $stats['centres_completed'] = trim((string)($statRow[3]  ?? '—'));
    $stats['overall_progress']  = trim((string)($statRow[6]  ?? '—'));
    $stats['centres_progress']  = trim((string)($statRow[8]  ?? '—'));
    $stats['cancelled']         = trim((string)($statRow[10] ?? '—'));

    // State breakdown: rows 5-16 (Kedah to TOTAL), stop at "Chart data"
    for ($i = 5; $i < count($allRows); $i++) {
        $row = $allRows[$i] ?? [];
        $col0 = trim((string)($row[0] ?? ''));
        if ($col0 === '' || $col0 === 'State' || stripos($col0, 'Chart data') !== false || stripos($col0, 'Gender') !== false || stripos($col0, 'Notes') !== false) {
            if (stripos($col0, 'Chart data') !== false) break;
            continue;
        }
        $pctRaw = trim((string)($row[3] ?? ''));
        $pctNum = (float)str_replace('%', '', $pctRaw);
        $stateRows[] = [
            'state'      => $col0,
            'centres'    => trim((string)($row[1] ?? '')),
            'attendance' => trim((string)($row[2] ?? '')),
            'pct'        => $pctRaw,
            'pct_num'    => $pctNum,
            'is_total'   => strtoupper($col0) === 'TOTAL',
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
