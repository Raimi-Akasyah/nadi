<?php
/** @var array $dash admin_dashboard() */
/** @var array $rows admin_learner_summaries() */
/** @var array $ext  external_enrollment_stats() */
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
<div class="adm">

  <!-- â•â•â• TOP BAR â•â•â• -->
  <div class="adm-topbar">
    <div class="adm-topbar-left">
      <span class="adm-topbar-label">Panel Penganjur</span>
      <h1 class="adm-title">Dashboard Admin</h1>
    </div>
    <div class="adm-topbar-right">
      <a class="adm-btn adm-btn--outline" href="<?= e($query(['export' => 'csv'])) ?>"><?= icon('download') ?> Eksport CSV</a>
      <form method="post" action="admin.php" style="margin:0">
        <?= csrf_field() ?>
        <input type="hidden" name="action" value="logout">
        <button type="submit" class="adm-btn adm-btn--ghost">Log Keluar</button>
      </form>
    </div>
  </div>

  <!-- â•â•â• TAB NAV â•â•â• -->
  <nav class="adm-tabnav">
    <a class="adm-tabnav-item adm-tabnav-item--active" href="admin.php">Dashboard LMS</a>
    <a class="adm-tabnav-item" href="programme.php">Dashboard Programme</a>
    <a class="adm-tabnav-item" href="centres.php">Pusat NADI</a>
  </nav>

  <!-- â•â•â• STAT CARDS â•â•â• -->
  <div class="adm-stats">
    <div class="adm-stat adm-stat--blue">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Peserta Berdaftar</span>
        <span class="adm-stat-icon"><?= icon('user') ?></span>
      </div>
      <div class="adm-stat-num"><?= e($dash['learners']) ?></div>
      <div class="adm-stat-sub">+<?= e($dash['learners_new']) ?> dalam 7 hari lepas</div>
    </div>
    <div class="adm-stat adm-stat--green">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Sijil Dikeluarkan</span>
        <span class="adm-stat-icon"><?= icon('award') ?></span>
      </div>
      <div class="adm-stat-num"><?= e($dash['certificates']) ?></div>
      <div class="adm-stat-sub"><?= e($pct($dash['certificates'], $dash['learners'])) ?> daripada peserta</div>
    </div>
    <div class="adm-stat adm-stat--amber">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Mula E-Learning</span>
        <span class="adm-stat-icon"><?= icon('book') ?></span>
      </div>
      <div class="adm-stat-num"><?= e($dash['started']) ?></div>
      <div class="adm-stat-sub"><?= e($pct($dash['started'], $dash['learners'])) ?> daripada peserta</div>
    </div>
  </div>
  <p class="adm-footnote"><?= icon('info') ?> "Mula" bermaksud peserta telah menyelesaikan sekurang-kurangnya satu pelajaran.</p>

  <!-- ═══ EXTERNAL ENROLLMENTS ═══ -->
  <?php if (!empty($ext)): ?>
  <div class="adm-section-label">Platform Luar (Teachable) — <?= e($ext['total']) ?> enrolmen</div>
  <div class="adm-stats" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))">
    <div class="adm-stat adm-stat--blue">
      <div class="adm-stat-top"><span class="adm-stat-label">Jumlah Enrolmen</span><span class="adm-stat-icon"><?= icon('user') ?></span></div>
      <div class="adm-stat-num"><?= e($ext['total']) ?></div>
    </div>
    <div class="adm-stat adm-stat--green">
      <div class="adm-stat-top"><span class="adm-stat-label">Sijil</span><span class="adm-stat-icon"><?= icon('award') ?></span></div>
      <div class="adm-stat-num"><?= e($ext['certificates']) ?></div>
      <div class="adm-stat-sub"><?= $ext['total'] > 0 ? round($ext['certificates'] * 100 / $ext['total']) . '%' : '&#8212;' ?></div>
    </div>
    <div class="adm-stat adm-stat--amber">
      <div class="adm-stat-top"><span class="adm-stat-label">Selesai</span><span class="adm-stat-icon"><?= icon('check') ?></span></div>
      <div class="adm-stat-num"><?= e($ext['completed']) ?></div>
      <div class="adm-stat-sub"><?= $ext['total'] > 0 ? round($ext['completed'] * 100 / $ext['total']) . '%' : '&#8212;' ?></div>
    </div>
    <div class="adm-stat">
      <div class="adm-stat-top"><span class="adm-stat-label">Belum Selesai</span><span class="adm-stat-icon"><?= icon('refresh') ?></span></div>
      <div class="adm-stat-num"><?= e($ext['in_progress']) ?></div>
      <div class="adm-stat-sub"><?= $ext['total'] > 0 ? round($ext['in_progress'] * 100 / $ext['total']) . '%' : '&#8212;' ?></div>
    </div>
  </div>

  <div class="adm-card">
    <div class="adm-learner-head">
      <h2 class="adm-card-title" style="margin:0">Senarai Enrolmen Platform Luar <span class="adm-count"><?= e($extTotal) ?></span></h2>
      <form method="get" action="admin.php" class="adm-search-row">
        <input type="hidden" name="q" value="<?= e($search) ?>">
        <input type="hidden" name="status" value="<?= e($status) ?>">
        <?php foreach ($filters as $k => $v): if ($v === '') continue; ?>
          <input type="hidden" name="<?= e($k) ?>" value="<?= e($v) ?>">
        <?php endforeach; ?>
        <input type="search" name="eq" value="<?= e($extSearch) ?>" class="adm-input adm-search-input" placeholder="Cari nama atau e-mel...">
        <select name="estatus" class="adm-select">
          <option value=""<?= $extStatus === '' ? ' selected' : '' ?>>Semua</option>
          <option value="completed"<?= $extStatus === 'completed' ? ' selected' : '' ?>>Selesai</option>
          <option value="pending"<?= $extStatus === 'pending' ? ' selected' : '' ?>>Belum Selesai</option>
        </select>
        <button type="submit" class="adm-btn adm-btn--primary adm-btn--sm"><?= icon('search') ?> Cari</button>
      </form>
    </div>
    <?php if (empty($extRows)): ?>
      <div class="adm-empty"><?= icon('search') ?><p>Tiada rekod dijumpai.</p></div>
    <?php else: ?>
      <div class="adm-table-wrap">
        <table class="adm-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>E-mel</th>
              <th>Tarikh Daftar</th>
              <th>Tarikh Selesai</th>
              <th class="adm-th-num">% Selesai</th>
              <th class="adm-th-num">Sijil</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($extRows as $er): ?>
            <tr>
              <td><span class="adm-name"><?= e(trim($er['first_name'] . ' ' . $er['last_name'])) ?></span></td>
              <td><a href="mailto:<?= e($er['email']) ?>" class="adm-link"><?= e($er['email']) ?></a></td>
              <td class="adm-nowrap"><?= e($er['enrolled_at'] ?? '&#8212;') ?></td>
              <td class="adm-nowrap"><?= $er['completed_at'] ? e($er['completed_at']) : '<span class="adm-pill adm-pill--grey">Belum</span>' ?></td>
              <td class="adm-td-num">
                <div class="adm-prog">
                  <div class="adm-bar<?= (int)$er['pct_completed'] >= 100 ? ' adm-bar--done' : '' ?>"><span style="width:<?= e($er['pct_completed']) ?>%"></span></div>
                  <span class="adm-pct"><?= e($er['pct_completed']) ?>%</span>
                </div>
              </td>
              <td class="adm-td-num">
                <?php if ($er['has_certificate']): ?>
                  <span class="adm-badge adm-badge--green"><?= icon('award') ?> Ada</span>
                <?php else: ?>
                  <span class="adm-pill adm-pill--grey">Tiada</span>
                <?php endif; ?>
              </td>
            </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
      <?php
        $extPages = max(1, (int)ceil($extTotal / 50));
        if ($extPages > 1):
          $epBase = 'admin.php?' . http_build_query(array_filter(['q' => $search, 'status' => $status, 'eq' => $extSearch, 'estatus' => $extStatus] + $filters, fn($v) => $v !== ''));
      ?>
      <div class="adm-pager">
        <?php if ($extPage > 1): ?><a class="adm-btn adm-btn--outline adm-btn--sm" href="<?= e($epBase . '&ep=' . ($extPage - 1)) ?>"><?= icon('prev') ?> Sebelum</a><?php endif; ?>
        <span class="adm-pager-label">Halaman <?= e($extPage) ?> / <?= e($extPages) ?></span>
        <?php if ($extPage < $extPages): ?><a class="adm-btn adm-btn--outline adm-btn--sm" href="<?= e($epBase . '&ep=' . ($extPage + 1)) ?>">Seterusnya <?= icon('next') ?></a><?php endif; ?>
      </div>
      <?php endif; ?>
    <?php endif; ?>
  </div>
  <?php endif; ?>

  <!-- â•â•â• FILTER â•â•â• -->
  <div class="adm-card">
    <form method="get" action="admin.php">
      <?php if ($search !== ''): ?><input type="hidden" name="q" value="<?= e($search) ?>"><?php endif; ?>
      <?php if ($status !== ''): ?><input type="hidden" name="status" value="<?= e($status) ?>"><?php endif; ?>
      <div class="adm-filter-row">
        <div class="adm-field">
          <label class="adm-label" for="f-negeri">Negeri</label>
          <select id="f-negeri" name="negeri" class="adm-select">
            <option value="">Semua Negeri</option>
            <?php foreach ($filterOptions['negeri'] as $opt): ?>
              <option value="<?= e($opt) ?>"<?= $filters['negeri'] === $opt ? ' selected' : '' ?>><?= e($opt) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div class="adm-field">
          <label class="adm-label" for="f-nadi">Pusat NADI</label>
          <select id="f-nadi" name="nadi" class="adm-select">
            <option value="">Semua Pusat</option>
            <?php foreach ($filterOptions['nadi_names'] as $opt): ?>
              <option value="<?= e($opt) ?>"<?= $filters['nadi'] === $opt ? ' selected' : '' ?>><?= e($opt) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div class="adm-field">
          <label class="adm-label" for="f-from">Dari Tarikh</label>
          <input id="f-from" type="date" name="date_from" value="<?= e($filters['date_from']) ?>" class="adm-input">
        </div>
        <div class="adm-field">
          <label class="adm-label" for="f-to">Hingga Tarikh</label>
          <input id="f-to" type="date" name="date_to" value="<?= e($filters['date_to']) ?>" class="adm-input">
        </div>
        <div class="adm-filter-btns">
          <button type="submit" class="adm-btn adm-btn--primary">Papar</button>
          <a href="admin.php" class="adm-btn adm-btn--outline">Set Semula</a>
        </div>
      </div>
    </form>
  </div>

  <!-- â•â•â• QUIZ + QUESTIONS â•â•â• -->
  <div class="adm-grid2">

    <!-- Quiz performance -->
    <div class="adm-card">
      <h2 class="adm-card-title">Prestasi Kuiz</h2>
      <table class="adm-table">
        <thead>
          <tr>
            <th>Kuiz</th>
            <th class="adm-th-num">Mencuba</th>
            <th class="adm-th-num">Lulus</th>
            <th class="adm-th-num">Percubaan</th>
            <th class="adm-th-num">Kadar Lulus</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($dash['quizzes'] as $q):
            $rate = $q['attempts'] > 0 ? (int)round($q['passes'] * 100 / $q['attempts']) : null;
            $rateClass = $rate === null ? 'adm-rate' : ($rate >= 75 ? 'adm-rate adm-rate--good' : ($rate >= 50 ? 'adm-rate adm-rate--mid' : 'adm-rate adm-rate--bad'));
          ?>
          <tr>
            <td>
              <span class="adm-quiz-name"><?= e($q['title']) ?></span>
              <span class="adm-chip"><?= e($q['track']) ?></span>
            </td>
            <td class="adm-td-num"><?= e($q['learners']) ?></td>
            <td class="adm-td-num"><?= e($q['passed_learners']) ?></td>
            <td class="adm-td-num"><?= e($q['attempts']) ?></td>
            <td class="adm-td-num"><span class="<?= $rateClass ?>"><?= $rate !== null ? $rate . '%' : 'â€”' ?></span></td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
      <p class="adm-footnote">Kadar lulus = percubaan yang lulus daripada semua percubaan.</p>
    </div>

    <!-- Most-missed questions -->
    <div class="adm-card">
      <h2 class="adm-card-title">Soalan Paling Kerap Salah</h2>
      <?php if ($dash['questions'] === []): ?>
        <div class="adm-empty">
          <?= icon('check') ?>
          <p>Tiada soalan yang kerap salah setakat ini.</p>
        </div>
      <?php else: ?>
        <ol class="adm-qlist">
          <?php foreach ($dash['questions'] as $s): ?>
          <li class="adm-qitem">
            <p class="adm-qtext"><?= e($s['text']) ?></p>
            <div class="adm-bar" aria-hidden="true"><span style="width:<?= e($s['percent']) ?>%"></span></div>
            <p class="adm-footnote"><?= e($s['percent']) ?>% salah &middot; <?= e($s['wrong']) ?>/<?= e($s['asked']) ?> jawapan &middot; <?= e($s['quizzes']) ?></p>
          </li>
          <?php endforeach; ?>
        </ol>
        <p class="adm-footnote">Daripada 5000 percubaan terkini.</p>
      <?php endif; ?>
    </div>

  </div>

  <!-- â•â•â• LEARNER TABLE â•â•â• -->
  <div class="adm-card">

    <!-- Card header: title + search in one row -->
    <div class="adm-learner-head">
      <h2 class="adm-card-title" style="margin:0">Peserta <span class="adm-count"><?= e($total) ?></span></h2>
      <form method="get" action="admin.php" class="adm-search-row">
        <?php foreach ($filters as $k => $v): if ($v === '') continue; ?>
          <input type="hidden" name="<?= e($k) ?>" value="<?= e($v) ?>">
        <?php endforeach; ?>
        <input type="search" name="q" value="<?= e($search) ?>" maxlength="100" placeholder="Cari nama, e-mel atau pusat NADIâ€¦" class="adm-input adm-search-input">
        <select name="status" class="adm-select">
          <option value=""<?= $status === '' ? ' selected' : '' ?>>Semua peserta</option>
          <option value="sijil"<?= $status === 'sijil' ? ' selected' : '' ?>>Ada sijil</option>
          <option value="belum"<?= $status === 'belum' ? ' selected' : '' ?>>Belum ada sijil</option>
        </select>
        <button type="submit" class="adm-btn adm-btn--primary"><?= icon('search') ?> Cari</button>
      </form>
    </div>

    <?php if ($rows === []): ?>
      <div class="adm-empty"><?= icon('search') ?><p>Tiada peserta dijumpai.</p></div>
    <?php else: ?>
      <div class="adm-table-wrap">
        <table class="adm-table adm-table--learners">
          <thead>
            <tr>
              <th>Nama</th>
              <th>E-mel</th>
              <th>Pusat NADI</th>
              <th>Pekerjaan</th>
              <th>Daftar</th>
              <th class="adm-th-num">E-Learning</th>
              <th class="adm-th-num">Kuiz Lulus</th>
              <th class="adm-th-num">Sijil</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($rows as $r):
              $l  = $r['learner'];
              $c  = $r['certificate'];
              $ep = $r['percent'][$course->track()] ?? 0;
            ?>
            <tr>
              <td>
                <span class="adm-name"><?= e($r['name']) ?></span>
                <span class="adm-meta"><?= e(implode(' Â· ', array_filter([(string)($l['gender'] ?? ''), 'Umur ' . $l['age']], 'strlen'))) ?></span>
              </td>
              <td><a href="mailto:<?= e($l['email']) ?>" class="adm-link"><?= e($l['email']) ?></a></td>
              <td>
                <?= e($l['nadi_centre'] ?? 'â€”') ?>
                <span class="adm-meta"><?= e($l['nadi_state'] ?? '') ?></span>
              </td>
              <td><?= e($l['occupation']) ?></td>
              <td class="adm-nowrap"><?= e(format_date_ms((string)$l['created_at'])) ?></td>
              <td class="adm-td-num">
                <div class="adm-prog">
                  <div class="adm-bar<?= $ep >= 100 ? ' adm-bar--done' : '' ?>"><span style="width:<?= e($ep) ?>%"></span></div>
                  <span class="adm-pct"><?= e($ep) ?>%</span>
                </div>
              </td>
              <td class="adm-td-num">
                <span class="adm-num-big"><?= e($r['quizzes_passed']) ?></span>
                <span class="adm-meta"><?= e($r['attempts']) ?> percubaan</span>
              </td>
              <td class="adm-td-num">
                <?php if ($c !== null): ?>
                  <a class="adm-cert-link" href="verify.php?<?= e(http_build_query(['code' => $c['code']])) ?>"><?= e($c['code']) ?></a>
                  <span class="adm-meta"><?= e(format_date_ms($c['date'])) ?></span>
                <?php else: ?>
                  <span class="adm-pill adm-pill--grey">Belum</span>
                <?php endif; ?>
              </td>
            </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
      <?php if ($pages > 1): ?>
        <div class="adm-pager">
          <?php if ($page > 1): ?><a class="adm-btn adm-btn--outline adm-btn--sm" href="<?= e($query(['page' => $page - 1])) ?>"><?= icon('prev') ?> Sebelum</a><?php endif; ?>
          <span class="adm-pager-label">Halaman <?= e($page) ?> / <?= e($pages) ?></span>
          <?php if ($page < $pages): ?><a class="adm-btn adm-btn--outline adm-btn--sm" href="<?= e($query(['page' => $page + 1])) ?>">Seterusnya <?= icon('next') ?></a><?php endif; ?>
        </div>
      <?php endif; ?>
    <?php endif; ?>
  </div>

</div><!-- /.adm -->
