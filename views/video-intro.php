<?php
/** @var array $learner */
/** @var array $introVideo */
?>
<main class="intro-video-page">
  <h1><?= e($introVideo['title'] ?? 'Video Pengenalan') ?></h1>
  <form method="post" action="video-intro.php" class="intro-skip-form">
    <?= csrf_field() ?>
    <button type="submit" class="btn btn-outline intro-skip-btn">Langkau Video</button>
  </form>
  <div class="intro-video-wrap">
    <iframe
      src="https://www.youtube-nocookie.com/embed/<?= e($introVideo['youtube'] ?? '') ?>?rel=0"
      title="<?= e($introVideo['title'] ?? 'Video Pengenalan') ?>"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      style="width:100%;aspect-ratio:16/9;"
    ></iframe>
  </div>
  <form method="post" action="video-intro.php" class="intro-continue-form">
    <?= csrf_field() ?>
    <button type="submit" class="btn btn-primary">Teruskan ke Kursus</button>
  </form>
</main>
