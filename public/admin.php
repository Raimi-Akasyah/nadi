<?php
declare(strict_types=1);

// Panel admin: course figures, the learner list and CSV export, for the organisers. On only when an admin password
// hash is configured (src/admin.php); otherwise this page answers 404.
require __DIR__ . '/../src/bootstrap.php';

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');

if (!admin_enabled()) {
    abort(404, 'Halaman tidak dijumpai.');
}

$loginError = null;
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    csrf_verify();
    if (($_POST['action'] ?? '') === 'logout') {
        admin_sign_out();
        redirect('admin.php');
    }
    $password = $_POST['password'] ?? '';
    $result = admin_sign_in(is_string($password) ? $password : '');
    if ($result === 'ok') {
        redirect('admin.php');
    }
    http_response_code($result === 'locked' ? 429 : 401);
    $loginError = $result === 'locked'
        ? 'Terlalu banyak cubaan log masuk. Sila tunggu ' . ADMIN_LOGIN_WINDOW_MINUTES . ' minit dan cuba lagi.'
        : 'Kata laluan salah.';
}

if (!admin_signed_in()) {
    render('admin-login', ['title' => 'Log Masuk Admin', 'error' => $loginError]);
    exit;
}

$search = mb_substr(normalize_name(is_string($_GET['q'] ?? null) ? $_GET['q'] : ''), 0, 100);
$status = in_array($_GET['status'] ?? '', ['sijil', 'belum'], true) ? $_GET['status'] : '';

// External enrollments search/filter
$extSearch = mb_substr(trim(is_string($_GET['eq'] ?? null) ? $_GET['eq'] : ''), 0, 100);
$extStatus = in_array($_GET['estatus'] ?? '', ['completed', 'pending'], true) ? $_GET['estatus'] : '';

// Filters
$negeri   = trim(is_string($_GET['negeri'] ?? null) ? $_GET['negeri'] : '');
$nadi     = trim(is_string($_GET['nadi'] ?? null) ? $_GET['nadi'] : '');
$dateFrom = (preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)($_GET['date_from'] ?? '')) ? (string)$_GET['date_from'] : '');
$dateTo   = (preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)($_GET['date_to'] ?? '')) ? (string)$_GET['date_to'] : '');

$filters = ['negeri' => $negeri, 'nadi' => $nadi, 'date_from' => $dateFrom, 'date_to' => $dateTo];

if (($_GET['export'] ?? '') === 'csv') {
    admin_export_csv($search, $status, $filters);
    exit;
}

$courseKey = Course::load()->key();
$total = admin_learners_count($courseKey, $search, $status, $filters);
$pages = max(1, (int)ceil($total / ADMIN_PAGE_SIZE));
$page = filter_var($_GET['page'] ?? 1, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) ?: 1;
$page = min($page, $pages);

$filterOptions = admin_filter_options();

render('admin', [
    'title'         => 'Panel Admin',
    'bodyClass'     => 'admin-page',
    'dash'          => admin_dashboard($filters),
    'ext'           => external_enrollment_stats(),
    'extRows'       => external_enrollment_rows(ADMIN_PAGE_SIZE, (max(1, (int)($_GET['ep'] ?? 1)) - 1) * ADMIN_PAGE_SIZE, $extSearch, $extStatus),
    'extTotal'      => external_enrollment_count($extSearch, $extStatus),
    'extPage'       => max(1, (int)($_GET['ep'] ?? 1)),
    'extSearch'     => $extSearch,
    'extStatus'     => $extStatus,
    'rows'          => admin_learner_summaries(admin_learners_find($courseKey, $search, $status, ADMIN_PAGE_SIZE, ($page - 1) * ADMIN_PAGE_SIZE, $filters)),
    'total'         => $total,
    'page'          => $page,
    'pages'         => $pages,
    'search'        => $search,
    'status'        => $status,
    'filters'       => $filters,
    'filterOptions' => $filterOptions,
]);
