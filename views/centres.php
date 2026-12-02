<?php
/**
 * @var array  $rows         Filtered CSV data rows (each is a raw array by column index)
 * @var array  $states        Sorted unique state values
 * @var string $stateFilter   Current state filter value
 * @var string $statusFilter  Current status filter value
 * @var string $search        Current search string
 * @var bool   $fetchError
 */
require_once __DIR__ . '/icons.php';

/**
 * Map a status string to a badge modifier class.
 * Contains "Completed" → completed; "In Progress" → progress; "Cancelled" → cancelled.
 */
$badgeClass = static function (string $status): string {
    $lc = strtolower($status);
    if (strpos($lc, 'completed') !== false) {
        return 'adm-badge--completed';
    }
    if (strpos($lc, 'in progress') !== false) {
        return 'adm-badge--progress';
    }
    if (strpos($lc, 'cancelled') !== false) {
        return 'adm-badge--cancelled';
    }
    return '';
};
?>
<div class="adm">

  <!-- ═══ TOP BAR ═══ -->
  <div class="adm-topbar">
    <div class="adm-topbar-left">
      <span class="adm-topbar-label">Panel Penganjur</span>
      <h1 class="adm-title">Pusat NADI</h1>
    </div>
  </div>

  <!-- ═══ TAB NAV ═══ -->
  <nav class="adm-tabnav">
    <a class="adm-tabnav-item" href="admin.php">Dashboard LMS</a>
    <a class="adm-tabnav-item" href="programme.php">Dashboard Programme</a>
    <a class="adm-tabnav-item adm-tabnav-item--active" href="centres.php">Pusat NADI</a>
  </nav>

  <?php if ($fetchError): ?>
    <div class="alert alert-error">
      Gagal memuatkan data daripada Google Sheets. Sila semak sambungan dan cuba lagi.
    </div>
  <?php endif; ?>

  <?php if (!$fetchError && $rows !== []): ?>

  <?php
  /* ── Section 1: Top 3 Performing Centres ── */
  $completedRows = array_filter($rows, fn($r) => stripos((string)($r[7] ?? ''), 'completed') !== false);
  usort($completedRows, fn($a, $b) => (int)($b[8] ?? 0) <=> (int)($a[8] ?? 0));
  $top3 = array_slice(array_values($completedRows), 0, 3);
  ?>

  <!-- ═══ SECTION 1 — TOP 3 PERFORMING CENTRES ═══ -->
  <div class="prog-banner prog-banner--top">
    🏆
    <div>3 Pusat Prestasi Terbaik</div>
  </div>

  <?php if ($top3 !== []): ?>
  <div class="prog-card-grid">
    <?php foreach ($top3 as $i => $r):
      $rankNum = $i + 1;
      $rankMod = $rankNum <= 3 ? ' prog-rank-badge--' . $rankNum : '';
      $target  = (int)($r[4] ?? 0);
      $att     = (int)($r[8] ?? 0);
      $rate    = $target > 0 ? round($att / $target * 100) : 0;
      $status  = trim((string)($r[7] ?? ''));
      $bClass  = $badgeClass($status);
    ?>
    <div class="prog-rank-card">
      <div><span class="prog-rank-badge<?= $rankMod ?>">#<?= $rankNum ?></span></div>
      <div class="prog-rank-card-name"><?= e($r[3] ?? '') ?></div>
      <div class="prog-rank-card-sub"><?= e($r[1] ?? '') ?> &bull; <?= e($r[2] ?? '') ?></div>
      <?php if (trim((string)($r[5] ?? '')) !== ''): ?>
        <div><span class="chip"><?= e($r[5]) ?></span></div>
      <?php endif; ?>
      <div class="prog-rank-card-stat">Kehadiran / Sasaran: <strong><?= e($att) ?> / <?= e($target) ?></strong></div>
      <div class="prog-rank-card-stat">Kadar Kehadiran: <strong><?= e($rate) ?>%</strong></div>
      <div class="prog-rank-card-sub">Tarikh Sesi: <?= e($r[6] ?? '') ?></div>
      <?php if ($status !== ''): ?>
        <div><span class="adm-badge <?= e($bClass) ?>"><?= e($status) ?></span></div>
      <?php endif; ?>
    </div>
    <?php endforeach; ?>
  </div>
  <?php else: ?>
    <p class="adm-footnote">Tiada data.</p>
  <?php endif; ?>

  <?php
  /* ── Section 2: Bottom 3 Performing Centres ── */
  $completedWithAtt = array_filter($completedRows, fn($r) => (int)($r[8] ?? 0) > 0 && (int)($r[4] ?? 0) > 0);
  usort($completedWithAtt, function($a, $b) {
      $rateA = (int)($a[8] ?? 0) / (int)($a[4] ?? 1);
      $rateB = (int)($b[8] ?? 0) / (int)($b[4] ?? 1);
      return $rateA <=> $rateB;
  });
  $bottom3 = array_slice(array_values($completedWithAtt), 0, 3);
  ?>

  <!-- ═══ SECTION 2 — BOTTOM 3 PERFORMING CENTRES ═══ -->
  <div class="prog-banner prog-banner--bottom">
    <?= icon('alert') ?>
    <div>3 Pusat Prestasi Terendah</div>
  </div>

  <?php if ($bottom3 !== []): ?>
  <div class="prog-card-grid">
    <?php foreach ($bottom3 as $r):
      $target  = (int)($r[4] ?? 0);
      $att     = (int)($r[8] ?? 0);
      $rate    = $target > 0 ? round($att / $target * 100) : 0;
      $status  = trim((string)($r[7] ?? ''));
      $bClass  = $badgeClass($status);
    ?>
    <div class="prog-rank-card">
      <div><span class="prog-rank-badge prog-rank-badge--low">Terendah</span></div>
      <div class="prog-rank-card-name"><?= e($r[3] ?? '') ?></div>
      <div class="prog-rank-card-sub"><?= e($r[1] ?? '') ?> &bull; <?= e($r[2] ?? '') ?></div>
      <?php if (trim((string)($r[5] ?? '')) !== ''): ?>
        <div><span class="chip"><?= e($r[5]) ?></span></div>
      <?php endif; ?>
      <div class="prog-rank-card-stat">Kehadiran / Sasaran: <strong><?= e($att) ?> / <?= e($target) ?></strong></div>
      <div class="prog-rank-card-stat">Kadar Kehadiran: <strong><?= e($rate) ?>%</strong></div>
      <div class="prog-rank-card-sub">Tarikh Sesi: <?= e($r[6] ?? '') ?></div>
      <?php if ($status !== ''): ?>
        <div><span class="adm-badge <?= e($bClass) ?>"><?= e($status) ?></span></div>
      <?php endif; ?>
    </div>
    <?php endforeach; ?>
  </div>
  <?php else: ?>
    <p class="adm-footnote">Tiada data.</p>
  <?php endif; ?>

  <?php
  /* ── Section 3: Session Mode Summary ── */
  $modeSummary = [];
  foreach ($rows as $r) {
      $mode = trim((string)($r[5] ?? ''));
      if ($mode === '') continue;
      if (!isset($modeSummary[$mode])) {
          $modeSummary[$mode] = ['count' => 0, 'attendance' => 0, 'completed' => 0];
      }
      $modeSummary[$mode]['count']++;
      $modeSummary[$mode]['attendance'] += (int)($r[8] ?? 0);
      if (stripos((string)($r[7] ?? ''), 'completed') !== false) {
          $modeSummary[$mode]['completed']++;
      }
  }
  ?>

  <!-- ═══ SECTION 3 — SESSION MODE SUMMARY ═══ -->
  <div class="prog-banner prog-banner--mode">
    <?= icon('info') ?>
    <div>Ringkasan Mod Sesi</div>
  </div>

  <?php if ($modeSummary !== []): ?>
  <div class="prog-card-grid">
    <?php foreach ($modeSummary as $mode => $data):
      $avgAtt = $data['completed'] > 0 ? round($data['attendance'] / $data['completed']) : 0;
    ?>
    <div class="prog-mode-card">
      <div class="prog-mode-card-title"><?= e($mode) ?></div>
      <div class="prog-mode-card-row">
        <span>Pusat</span>
        <span class="prog-mode-card-val"><?= e($data['count']) ?></span>
      </div>
      <div class="prog-mode-card-row">
        <span>Jumlah peserta</span>
        <span class="prog-mode-card-val"><?= e($data['attendance']) ?></span>
      </div>
      <div class="prog-mode-card-row">
        <span>Pusat selesai</span>
        <span class="prog-mode-card-val"><?= e($data['completed']) ?></span>
      </div>
      <div class="prog-mode-card-row">
        <span>Avg kehadiran / selesai</span>
        <span class="prog-mode-card-val"><?= e($avgAtt) ?></span>
      </div>
    </div>
    <?php endforeach; ?>
  </div>
  <?php else: ?>
    <p class="adm-footnote">Tiada data mod.</p>
  <?php endif; ?>

  <?php endif; /* end !$fetchError && $rows !== [] */ ?>

  <!-- ═══ SECTION 4 — FILTER + FULL TABLE ═══ -->

  <!-- ═══ FILTER ═══ -->
  <div class="adm-card">
    <form method="get" action="centres.php">
      <div class="adm-filter-row">
        <div class="adm-field">
          <label class="adm-label" for="f-state">State</label>
          <select id="f-state" name="state" class="adm-select">
            <option value="">All States</option>
            <?php foreach ($states as $st): ?>
              <option value="<?= e($st) ?>"<?= $stateFilter === $st ? ' selected' : '' ?>><?= e($st) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div class="adm-field">
          <label class="adm-label" for="f-status">Status</label>
          <select id="f-status" name="status" class="adm-select">
            <option value=""<?= $statusFilter === '' ? ' selected' : '' ?>>All Status</option>
            <option value="Completed"<?= $statusFilter === 'Completed' ? ' selected' : '' ?>>Completed</option>
            <option value="In Progress"<?= $statusFilter === 'In Progress' ? ' selected' : '' ?>>In Progress</option>
            <option value="Cancelled"<?= $statusFilter === 'Cancelled' ? ' selected' : '' ?>>Cancelled</option>
          </select>
        </div>
        <div class="adm-field">
          <label class="adm-label" for="f-q">NADI Centre</label>
          <input id="f-q" type="search" name="q" value="<?= e($search) ?>" placeholder="Cari nama pusat…" class="adm-input" style="min-width:200px">
        </div>
        <div class="adm-filter-btns">
          <button type="submit" class="adm-btn adm-btn--primary">Papar</button>
          <a href="centres.php" class="adm-btn adm-btn--outline">Set Semula</a>
        </div>
      </div>
    </form>
  </div>

  <!-- ═══ RESULTS ═══ -->
  <?php if (!$fetchError): ?>
    <p class="adm-footnote"><?= e(count($rows)) ?> rekod dijumpai.</p>

    <?php if ($rows !== []): ?>
    <div class="adm-table-wrap">
      <table class="adm-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>State</th>
            <th>NADI Centre</th>
            <th>Mode</th>
            <th>Session Date</th>
            <th>Status</th>
            <th>Attendance / Target</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($rows as $r):
            $status    = trim((string)($r[7] ?? ''));
            $bClass    = $badgeClass($status);
          ?>
          <tr>
            <td><?= e($r[0] ?? '') ?></td>
            <td><?= e($r[1] ?? '') ?></td>
            <td><?= e($r[3] ?? '') ?></td>
            <td><?= e($r[5] ?? '') ?></td>
            <td class="adm-nowrap"><?= e($r[6] ?? '') ?></td>
            <td>
              <?php if ($status !== ''): ?>
                <span class="adm-badge <?= e($bClass) ?>"><?= e($status) ?></span>
              <?php else: ?>
                —
              <?php endif; ?>
            </td>
            <td><?= e(trim((string)($r[8] ?? ''))) ?> / <?= e(trim((string)($r[4] ?? ''))) ?></td>
            <td><?= e($r[16] ?? '') ?></td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
    <?php else: ?>
    <div class="adm-card">
      <div class="adm-empty">
        <p>Tiada rekod ditemui dengan penapis ini.</p>
      </div>
    </div>
    <?php endif; ?>
  <?php endif; ?>

</div><!-- /.adm -->
