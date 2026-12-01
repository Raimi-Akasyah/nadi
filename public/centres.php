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

$centreUrl = 'https://docs.google.com/spreadsheets/d/1kZ7rpIf66C1lrvKc6Y9wP2d5eUVcZwAN5JWUaUP2moQ/gviz/tq?tqx=out:csv&sheet=Centre+Tracker';

$allRows    = fetch_csv_rows($centreUrl);
$fetchError = $allRows === [];

// Collect filter values from GET
$stateFilter  = trim(is_string($_GET['state']  ?? null) ? $_GET['state']  : '');
$statusFilter = trim(is_string($_GET['status'] ?? null) ? $_GET['status'] : '');
$search       = trim(is_string($_GET['q']      ?? null) ? $_GET['q']      : '');

$dataRows = [];
$states   = [];

if (!$fetchError) {
    // Skip header row (index 0); keep rows where col 0 is not empty and not "No."
    foreach ($allRows as $i => $row) {
        if ($i === 0) {
            continue;
        }
        $col0 = trim((string)($row[0] ?? ''));
        if ($col0 === '' || strtolower($col0) === 'no.') {
            continue;
        }
        $dataRows[] = $row;
        $state = trim((string)($row[1] ?? ''));
        if ($state !== '') {
            $states[$state] = true;
        }
    }
    $states = array_keys($states);
    sort($states);

    // Apply filters
    if ($stateFilter !== '') {
        $dataRows = array_values(array_filter($dataRows, static function (array $r) use ($stateFilter): bool {
            return trim((string)($r[1] ?? '')) === $stateFilter;
        }));
    }
    if ($statusFilter !== '') {
        $sf = strtolower($statusFilter);
        $dataRows = array_values(array_filter($dataRows, static function (array $r) use ($sf): bool {
            return stripos((string)($r[7] ?? ''), $sf) !== false;
        }));
    }
    if ($search !== '') {
        $dataRows = array_values(array_filter($dataRows, static function (array $r) use ($search): bool {
            return stripos((string)($r[3] ?? ''), $search) !== false;
        }));
    }
}

render('centres', [
    'title'        => 'Pusat NADI',
    'bodyClass'    => 'admin-page',
    'rows'         => $dataRows,
    'states'       => $states,
    'stateFilter'  => $stateFilter,
    'statusFilter' => $statusFilter,
    'search'       => $search,
    'fetchError'   => $fetchError,
]);
