<?php
/**
 * @var array  $stats      Keys: total_attendance, centres_completed, overall_progress, cancelled
 * @var array  $stateRows  Each: state, centres, attendance, pct
 * @var bool   $fetchError
 */
?>
<div class="adm">

  <!-- ═══ TOP BAR ═══ -->
  <div class="adm-topbar">
    <div class="adm-topbar-left">
      <span class="adm-topbar-label">Panel Penganjur</span>
      <h1 class="adm-title">Dashboard Programme</h1>
    </div>
  </div>

  <!-- ═══ TAB NAV ═══ -->
  <nav class="adm-tabnav">
    <a class="adm-tabnav-item" href="admin.php">Dashboard LMS</a>
    <a class="adm-tabnav-item adm-tabnav-item--active" href="programme.php">Dashboard Programme</a>
    <a class="adm-tabnav-item" href="centres.php">Pusat NADI</a>
  </nav>

  <?php if ($fetchError): ?>
    <div class="alert alert-error">
      Gagal memuatkan data daripada Google Sheets. Sila semak sambungan dan cuba lagi.
    </div>
  <?php endif; ?>

  <!-- ═══ STAT CARDS ═══ -->
  <div class="adm-stats">
    <div class="adm-stat adm-stat--blue">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Total Attendance</span>
      </div>
      <div class="adm-stat-num"><?= e($stats['total_attendance']) ?></div>
    </div>
    <div class="adm-stat adm-stat--green">
      <div class="adm-stat-top">
        <span class="adm-stat-label">NADI Centres Completed</span>
      </div>
      <div class="adm-stat-num"><?= e($stats['centres_completed']) ?></div>
    </div>
    <div class="adm-stat adm-stat--amber">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Overall Progress</span>
      </div>
      <div class="adm-stat-num"><?= e($stats['overall_progress']) ?></div>
    </div>
    <div class="adm-stat adm-stat--grey">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Cancelled / Rescheduled</span>
      </div>
      <div class="adm-stat-num"><?= e($stats['cancelled']) ?></div>
    </div>
  </div>

  <!-- ═══ STATE BREAKDOWN ═══ -->
  <?php if (!$fetchError && $stateRows !== []): ?>
  <div class="adm-card">
    <h2 class="adm-card-title">State Breakdown</h2>
    <div class="adm-table-wrap">
      <table class="adm-table">
        <thead>
          <tr>
            <th>State</th>
            <th>Centres Completed / Target</th>
            <th>Attendance / Target</th>
            <th>% Attendance</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($stateRows as $row):
            // Parse numeric percent value for the bar width (e.g. "16.1%" → 16.1), clamp 0–100
            $pctStr = $row['pct'];
            $pctNum = (float)preg_replace('/[^0-9.]/', '', $pctStr);
            $pctNum = max(0.0, min(100.0, $pctNum));
          ?>
          <tr>
            <td><?= e($row['state']) ?></td>
            <td><?= e($row['centres']) ?></td>
            <td><?= e($row['attendance']) ?></td>
            <td>
              <div class="adm-prog">
                <div class="adm-bar"><span style="width:<?= e(number_format($pctNum, 1)) ?>%"></span></div>
                <span class="adm-pct"><?= e($pctStr) ?></span>
              </div>
            </td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </div>
  <?php elseif (!$fetchError): ?>
  <div class="adm-card">
    <div class="adm-empty">
      <p>Tiada data pecahan negeri ditemui.</p>
    </div>
  </div>
  <?php endif; ?>

</div><!-- /.adm -->
