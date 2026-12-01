<?php
/** @var array $dash admin_dashboard() */
/** @var array $rows admin_learner_summaries() */
/** @var int $total */
/** @var int $page */
/** @var int $pages */
/** @var string $search */
/** @var string $status */
/** @var array $filters */
/** @var array $filterOptions */
require_once __DIR__ . '/icons.php';

$pct = static function (int $part, int $whole): string {
    return $whole > 0 ? (string)round($part * 100 / $whole) . '%' : '-';
};
$query = static function (array $extra) use ($search, $status, $filters): string {
    return 'admin.php?' . http_build_query(array_filter(['q' => $search, 'status' => $status] + $filters + $extra, static function ($v): bool {
        return $v !== '' && $v !== null;
    }));
};
/** @var Course $course */
$course = $dash['course'];
?>
<main class="admin-shell">

    <!-- ── Header ── -->
    <div class="admin-head">
        <div class="admin-head-left">
            <span class="admin-eyebrow"><?= icon('shield') ?> Panel Penganjur</span>
            <h1>Dashboard Admin</h1>
        </div>
        <div class="admin-actions">
            <a class="btn btn-primary" href="<?= e($query(['export' => 'csv'])) ?>"><?= icon('download') ?>Eksport CSV</a>
            <form method="post" action="admin.php" class="inline-form">
                <?= csrf_field() ?>
                <input type="hidden" name="action" value="logout">
                <button type="submit" class="btn btn-outline">Log Keluar</button>
            </form>
        </div>
    </div>

    <!-- ── Stat cards ── -->
    <ul class="admin-stats">
        <li class="admin-stat">
            <div class="admin-stat-icon admin-stat-icon--blue"><?= icon('user') ?></div>
            <div class="admin-stat-body">
                <span class="admin-stat-label">Peserta Berdaftar</span>
                <span class="admin-stat-num"><?= e($dash['learners']) ?></span>
                <span class="admin-stat-sub">+<?= e($dash['learners_new']) ?> dalam 7 hari lepas</span>
            </div>
        </li>
        <li class="admin-stat admin-stat--green">
            <div class="admin-stat-icon admin-stat-icon--green"><?= icon('award') ?></div>
            <div class="admin-stat-body">
                <span class="admin-stat-label">Sijil Dikeluarkan</span>
                <span class="admin-stat-num"><?= e($dash['certificates']) ?></span>
                <span class="admin-stat-sub"><?= e($pct($dash['certificates'], $dash['learners'])) ?> daripada peserta</span>
            </div>
        </li>
        <li class="admin-stat admin-stat--amber">
            <div class="admin-stat-icon admin-stat-icon--amber"><?= icon('book') ?></div>
            <div class="admin-stat-body">
                <span class="admin-stat-label">Mula E-Learning</span>
                <span class="admin-stat-num"><?= e($dash['started']) ?></span>
                <span class="admin-stat-sub"><?= e($pct($dash['started'], $dash['learners'])) ?> daripada peserta</span>
            </div>
        </li>
    </ul>
    <p class="muted small admin-note"><?= icon('info') ?> "Mula" bermaksud peserta telah menyelesaikan sekurang-kurangnya satu pelajaran.</p>

    <!-- ── Filter bar ── -->
    <div class="card admin-filter-card">
        <p class="admin-filter-title"><?= icon('search') ?> Tapis Data</p>
        <form method="get" action="admin.php" class="admin-filter-form">
            <?php if ($search !== ''): ?><input type="hidden" name="q" value="<?= e($search) ?>"><?php endif; ?>
            <?php if ($status !== ''): ?><input type="hidden" name="status" value="<?= e($status) ?>"><?php endif; ?>
            <div class="admin-filter-row">
                <label class="admin-filter-field">
                    <span class="admin-filter-label">Negeri</span>
                    <select name="negeri">
                        <option value="">Semua Negeri</option>
                        <?php foreach ($filterOptions['negeri'] as $opt): ?>
                            <option value="<?= e($opt) ?>"<?= $filters['negeri'] === $opt ? ' selected' : '' ?>><?= e($opt) ?></option>
                        <?php endforeach; ?>
                    </select>
                </label>
                <label class="admin-filter-field">
                    <span class="admin-filter-label">Pusat NADI</span>
                    <select name="nadi">
                        <option value="">Semua Pusat NADI</option>
                        <?php foreach ($filterOptions['nadi_names'] as $opt): ?>
                            <option value="<?= e($opt) ?>"<?= $filters['nadi'] === $opt ? ' selected' : '' ?>><?= e($opt) ?></option>
                        <?php endforeach; ?>
                    </select>
                </label>
                <label class="admin-filter-field">
                    <span class="admin-filter-label">Dari Tarikh</span>
                    <input type="date" name="date_from" value="<?= e($filters['date_from']) ?>">
                </label>
                <label class="admin-filter-field">
                    <span class="admin-filter-label">Hingga Tarikh</span>
                    <input type="date" name="date_to" value="<?= e($filters['date_to']) ?>">
                </label>
                <div class="admin-filter-actions">
                    <button type="submit" class="btn btn-primary btn-sm">Papar</button>
                    <a class="btn btn-outline btn-sm" href="admin.php">Set Semula</a>
                </div>
            </div>
        </form>
    </div>

    <!-- ── Quiz + Questions grid ── -->
    <div class="admin-grid">
        <section class="card admin-card" aria-labelledby="kuiz-heading">
            <div class="admin-card-header">
                <h2 id="kuiz-heading"><?= icon('quiz') ?> Prestasi Kuiz</h2>
            </div>
            <div class="admin-table-wrap">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th scope="col">Kuiz</th>
                            <th scope="col">Mencuba</th>
                            <th scope="col">Lulus</th>
                            <th scope="col">Percubaan</th>
                            <th scope="col">Kadar Lulus</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($dash['quizzes'] as $q): ?>
                            <?php
                                $rate = $q['attempts'] > 0 ? round($q['passes'] * 100 / $q['attempts']) : null;
                                $rateClass = $rate === null ? '' : ($rate >= 75 ? ' is-good' : ($rate >= 50 ? ' is-mid' : ' is-bad'));
                            ?>
                            <tr>
                                <th scope="row">
                                    <?= e($q['title']) ?>
                                    <span class="admin-tag"><?= e($q['track']) ?></span>
                                </th>
                                <td><?= e($q['learners']) ?></td>
                                <td><?= e($q['passed_learners']) ?></td>
                                <td><?= e($q['attempts']) ?></td>
                                <td><span class="admin-rate<?= $rateClass ?>"><?= $rate !== null ? $rate . '%' : '-' ?></span></td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
            <p class="muted small">Kadar lulus = percubaan yang lulus daripada semua percubaan.</p>
        </section>

        <section class="card admin-card" aria-labelledby="soalan-heading">
            <div class="admin-card-header">
                <h2 id="soalan-heading"><?= icon('alert') ?> Soalan Paling Kerap Salah</h2>
            </div>
            <?php if ($dash['questions'] === []): ?>
                <div class="admin-empty">
                    <span class="admin-empty-icon"><?= icon('check') ?></span>
                    <p>Tiada soalan yang kerap salah setakat ini.</p>
                </div>
            <?php else: ?>
                <ol class="admin-questions">
                    <?php foreach ($dash['questions'] as $s): ?>
                        <li class="admin-question-item">
                            <p class="admin-question-text"><?= e($s['text']) ?></p>
                            <div class="admin-bar" aria-hidden="true"><span style="width: <?= e($s['percent']) ?>%"></span></div>
                            <p class="muted small"><?= e($s['percent']) ?>% salah &middot; <?= e($s['wrong']) ?>/<?= e($s['asked']) ?> jawapan &middot; <?= e($s['quizzes']) ?></p>
                        </li>
                    <?php endforeach; ?>
                </ol>
                <p class="muted small">Daripada 5000 percubaan terkini.</p>
            <?php endif; ?>
        </section>
    </div>

    <!-- ── Learner table ── -->
    <section class="card admin-card" aria-labelledby="peserta-heading">
        <div class="admin-card-head">
            <h2 id="peserta-heading"><?= icon('list') ?> Peserta <span class="admin-count">(<?= e($total) ?>)</span></h2>
            <form method="get" action="admin.php" class="admin-filters" role="search">
                <?php foreach ($filters as $k => $v): if ($v === '') continue; ?>
                    <input type="hidden" name="<?= e($k) ?>" value="<?= e($v) ?>">
                <?php endforeach; ?>
                <label class="sr-only" for="ad-q">Cari peserta</label>
                <input id="ad-q" type="search" name="q" value="<?= e($search) ?>" maxlength="100" placeholder="Cari nama, e-mel atau pusat NADI…">
                <label class="sr-only" for="ad-status">Status</label>
                <select id="ad-status" name="status">
                    <option value=""<?= $status === '' ? ' selected' : '' ?>>Semua peserta</option>
                    <option value="sijil"<?= $status === 'sijil' ? ' selected' : '' ?>>Ada sijil</option>
                    <option value="belum"<?= $status === 'belum' ? ' selected' : '' ?>>Belum ada sijil</option>
                </select>
                <button type="submit" class="btn btn-primary btn-sm"><?= icon('search') ?>Cari</button>
            </form>
        </div>

        <?php if ($rows === []): ?>
            <div class="admin-empty">
                <span class="admin-empty-icon"><?= icon('search') ?></span>
                <p>Tiada peserta dijumpai.</p>
            </div>
        <?php else: ?>
            <div class="admin-table-wrap">
                <table class="admin-table admin-learners">
                    <thead>
                        <tr>
                            <th scope="col">Nama</th>
                            <th scope="col">E-mel</th>
                            <th scope="col">Pusat NADI</th>
                            <th scope="col">Pekerjaan</th>
                            <th scope="col">Daftar</th>
                            <th scope="col">E-Learning</th>
                            <th scope="col">Kuiz Lulus</th>
                            <th scope="col">Sijil</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($rows as $r):
                            $l = $r['learner'];
                            $c = $r['certificate'];
                            $ePct = $r['percent'][$course->track()] ?? 0;
                        ?>
                            <tr>
                                <th scope="row">
                                    <span class="admin-learner-name"><?= e($r['name']) ?></span>
                                    <span class="admin-sub"><?= e(implode(' · ', array_filter([(string)($l['gender'] ?? ''), 'Umur ' . $l['age']], 'strlen'))) ?></span>
                                </th>
                                <td><a href="mailto:<?= e($l['email']) ?>" class="admin-email-link"><?= e($l['email']) ?></a></td>
                                <td>
                                    <?= e($l['nadi_centre'] ?? '-') ?>
                                    <span class="admin-sub"><?= e($l['nadi_state'] ?? '') ?></span>
                                </td>
                                <td><?= e($l['occupation']) ?></td>
                                <td class="admin-nowrap"><?= e(format_date_ms((string)$l['created_at'])) ?></td>
                                <td>
                                    <div class="admin-progress-wrap">
                                        <div class="admin-bar<?= $ePct >= 100 ? ' is-complete' : '' ?>" aria-hidden="true"><span style="width: <?= e($ePct) ?>%"></span></div>
                                        <span class="admin-pct-label"><?= e($ePct) ?>%</span>
                                    </div>
                                </td>
                                <td>
                                    <span class="admin-quiz-passed"><?= e($r['quizzes_passed']) ?></span>
                                    <span class="admin-sub"><?= e($r['attempts']) ?> percubaan</span>
                                </td>
                                <td>
                                    <?php if ($c !== null): ?>
                                        <span class="admin-cert-badge"><?= icon('award') ?></span>
                                        <a class="cert-code" href="verify.php?<?= e(http_build_query(['code' => $c['code']])) ?>"><?= e($c['code']) ?></a>
                                        <span class="admin-sub"><?= e(format_date_ms($c['date'])) ?></span>
                                    <?php else: ?>
                                        <span class="admin-badge-pending">Belum</span>
                                    <?php endif; ?>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
            <?php if ($pages > 1): ?>
                <nav class="admin-pager" aria-label="Halaman senarai peserta">
                    <?php if ($page > 1): ?><a class="btn btn-nav btn-sm" href="<?= e($query(['page' => $page - 1])) ?>"><?= icon('prev') ?>Sebelum</a><?php endif; ?>
                    <span class="admin-pager-info">Halaman <?= e($page) ?> / <?= e($pages) ?></span>
                    <?php if ($page < $pages): ?><a class="btn btn-nav btn-sm" href="<?= e($query(['page' => $page + 1])) ?>">Seterusnya<?= icon('next') ?></a><?php endif; ?>
                </nav>
            <?php endif; ?>
        <?php endif; ?>
    </section>

</main>
