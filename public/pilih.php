<?php
declare(strict_types=1);

// After registration/resume: go straight to course.php.
require __DIR__ . '/../src/bootstrap.php';

$learner = require_learner();
flash_take(); // clear any flash message
redirect('course.php');
