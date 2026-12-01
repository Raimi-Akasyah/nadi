<?php
declare(strict_types=1);

// After registration/resume: route new learners to the intro video, returning learners to course.php.
require __DIR__ . '/../src/bootstrap.php';

$learner = require_learner();
$learnerId = (int)$learner['id'];
flash_take(); // clear any flash message even if unused

if (completion_find($learnerId, Course::load()->key()) !== null) {
    redirect('course.php');
} elseif (count(progress_keys($learnerId)) > 0) {
    redirect('course.php');
} else {
    redirect('video-intro.php');
}
