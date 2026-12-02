<?php
/**
 * @var array  $stats      Keys: total_attendance, centres_completed, overall_progress, centres_progress, cancelled
 * @var array  $stateRows  Each: state, centres, attendance, pct, pct_num, is_total
 * @var bool   $fetchError
 */
require_once __DIR__ . '/icons.php';

/** Programme participant target — update here when the goal changes. */
if (!defined('PROG_TARGET')) {
    define('PROG_TARGET', '5,010');
}
?>
<div class="adm">

  <!-- TOP BAR -->
  <div class="adm-topbar">
    <div class="adm-topbar-left">
      <span class="adm-topbar-label">Panel Penganjur</span>
      <h1 class="adm-title">Dashboard Programme</h1>
    </div>
    <div class="adm-topbar-right">
      <span class="adm-footnote"><?= icon('info') ?> Data dari Google Sheets — dikemas kini secara langsung</span>
    </div>
  </div>

  <!-- TAB NAV -->
  <nav class="adm-tabnav">
    <a class="adm-tabnav-item" href="admin.php">Dashboard LMS</a>
    <a class="adm-tabnav-item adm-tabnav-item--active" href="programme.php">Dashboard Programme</a>
    <a class="adm-tabnav-item" href="centres.php">Pusat NADI</a>
  </nav>

  <?php if ($fetchError): ?>
    <div class="alert alert-error" role="alert">
      <?= icon('alert') ?> Gagal memuatkan data daripada Google Sheets. Sila semak sambungan internet server dan cuba lagi.
    </div>
  <?php else: ?>

  <!-- SECTION 1 — STAT STRIP (6 cards) -->
  <div class="adm-stats" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))">
    <div class="adm-stat adm-stat--blue">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Total Kehadiran</span>
        <span class="adm-stat-icon"><?= icon('user') ?></span>
      </div>
      <div class="adm-stat-num" style="font-size:1.6rem"><?= e($stats['total_attendance']) ?></div>
      <div class="adm-stat-sub">Daripada sasaran <?= PROG_TARGET ?></div>
    </div>
    <div class="adm-stat adm-stat--green">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Pusat NADI Selesai</span>
        <span class="adm-stat-icon"><?= icon('check') ?></span>
      </div>
      <div class="adm-stat-num" style="font-size:1.6rem"><?= e($stats['centres_completed']) ?></div>
      <div class="adm-stat-sub">Daripada sasaran 167 pusat</div>
    </div>
    <div class="adm-stat" style="border-top-color:var(--danger)">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Dibatalkan / Dijadual Semula</span>
        <span class="adm-stat-icon"><?= icon('alert') ?></span>
      </div>
      <div class="adm-stat-num" style="font-size:1.6rem"><?= e($stats['cancelled']) ?></div>
      <div class="adm-stat-sub">Perlu tindakan susulan</div>
    </div>
    <div class="adm-stat adm-stat--amber">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Sasaran Peserta</span>
        <span class="adm-stat-icon"><?= icon('flag') ?></span>
      </div>
      <div class="adm-stat-num" style="font-size:1.6rem"><?= PROG_TARGET ?></div>
      <div class="adm-stat-sub">Jumlah sasaran keseluruhan</div>
    </div>
    <div class="adm-stat adm-stat--amber">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Kemajuan Keseluruhan</span>
        <span class="adm-stat-icon"><?= icon('flag') ?></span>
      </div>
      <div class="adm-stat-num" style="font-size:1.6rem"><?= e($stats['overall_progress']) ?></div>
      <div class="adm-stat-sub">Kehadiran vs sasaran</div>
    </div>
    <div class="adm-stat">
      <div class="adm-stat-top">
        <span class="adm-stat-label">Pusat Dalam Proses</span>
        <span class="adm-stat-icon"><?= icon('refresh') ?></span>
      </div>
      <div class="adm-stat-num" style="font-size:1.6rem"><?= e($stats['centres_progress'] ?? '—') ?></div>
      <div class="adm-stat-sub">Sesi belum selesai</div>
    </div>
  </div>

  <!-- SECTION 2 — SESSION MODE BREAKDOWN BANNER -->
  <div class="prog-banner prog-banner--mode">
    <?= icon('info') ?>
    <div>
      <div>Pecahan Mod Sesi</div>
      <div style="font-weight:400;font-size:.9rem;margin-top:2px">Lihat tab Pusat NADI untuk pecahan mengikut mod sesi. Data mod sesi tidak tersedia dalam sumber data programme ini.</div>
    </div>
  </div>

  <!-- SECTION 3 — STATE COVERAGE TABLE -->
  <?php if ($stateRows !== []): ?>
  <div class="adm-card">
    <h2 class="adm-card-title">Pecahan Mengikut Negeri</h2>
    <div class="adm-table-wrap">
      <table class="adm-table">
        <thead>
          <tr>
            <th>Negeri</th>
            <th>Pusat Selesai / Sasaran</th>
            <th>Kehadiran / Sasaran</th>
            <th>% Kehadiran</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($stateRows as $r): ?>
          <tr<?= $r['is_total'] ? ' class="prog-total-row"' : '' ?>>
            <td><?= e($r['state']) ?></td>
            <td><?= e($r['centres']) ?></td>
            <td><?= e($r['attendance']) ?></td>
            <td>
              <div class="adm-prog">
                <div class="adm-bar<?= $r['pct_num'] >= 100 ? ' adm-bar--done' : '' ?>">
                  <span style="width:<?= e(min(100, $r['pct_num'])) ?>%"></span>
                </div>
                <span class="adm-pct"><?= e($r['pct']) ?></span>
              </div>
            </td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
    <p class="adm-footnote"><?= icon('info') ?> Data dikemaskini setiap kali halaman dimuatkan (cache 5 minit).</p>
  </div>
  <?php endif; ?>

  <?php endif; ?>
</div>
