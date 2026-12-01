<?php
declare(strict_types=1);
require __DIR__ . '/../src/bootstrap.php';
ini_set('display_errors', '1');
error_reporting(E_ALL);
$learner = require_learner();
$learnerId = (int)$learner['id'];
// Skip if already seen or if returning learner with existing progress
if (!empty($_SESSION['intro_seen_' . $learnerId]) || !empty(progress_keys($learnerId))) {
    redirect('course.php');
}
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    csrf_verify();
    $_SESSION['intro_seen_' . $learnerId] = true;
    redirect('course.php');
}
$courseData = Course::load();
$introVideo = $courseData->introVideo();
render('video-intro', [
    'title'      => 'Video Pengenalan',
    'learner'    => $learner,
    'introVideo' => $introVideo,
]);
