<?php
/**
 * @var array  $rows         Filtered CSV data rows (each is a raw array by column index)
 * @var array  $states        Sorted unique state values
 * @var string $stateFilter   Current state filter value
 * @var string $statusFilter  Current status filter value
 * @var string $search        Current search string
 * @var bool   $fetchError
 */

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
