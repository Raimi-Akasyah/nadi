<?php
declare(strict_types=1);

/** Current local time for DB timestamps (never DB NOW()). */
function now_str(): string
{
    return date('Y-m-d H:i:s');
}

function learner_create(array $clean, string $tokenHash): int
{
    $stmt = db()->prepare(
        'INSERT INTO learners (full_name, age, gender, email, occupation, nadi_state, nadi_centre, token_hash, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $clean['full_name'],
        (int)$clean['age'],
        (string)($clean['gender'] ?? ''),
        $clean['email'] ?: null,
        (string)($clean['occupation_text'] ?? $clean['occupation'] ?? ''),
        (string)($clean['state'] ?? $clean['nadi_state'] ?? ''),
        (string)($clean['nadi_name'] ?? $clean['nadi_centre'] ?? ''),
        $tokenHash,
        now_str(),
    ]);
    return (int)db()->lastInsertId();
}

function learner_find(int $id): ?array
{
    $stmt = db()->prepare('SELECT * FROM learners WHERE id = ?');
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    return $row === false ? null : $row;
}

/** The learner for a remember-cookie token hash: the registration token or one added on resume. */
function learner_find_by_token_hash(string $h): ?array
{
    $stmt = db()->prepare('SELECT * FROM learners WHERE token_hash = ?');
    $stmt->execute([$h]);
    $row = $stmt->fetch();
    if ($row !== false) {
        return $row;
    }
    $stmt = db()->prepare(
        'SELECT l.* FROM learner_tokens t JOIN learners l ON l.id = t.learner_id WHERE t.token_hash = ?'
    );
    $stmt->execute([$h]);
    $row = $stmt->fetch();
    return $row === false ? null : $row;
}

/** Add a remember-cookie token for a learner (used when resuming with "Ingat saya" ticked). */
function learner_token_add(int $learnerId, string $tokenHash): void
{
    $stmt = db()->prepare('INSERT INTO learner_tokens (learner_id, token_hash, created_at) VALUES (?, ?, ?)');
    $stmt->execute([$learnerId, $tokenHash, now_str()]);
}

/**
 * The learner to resume for an e-mail address (case-insensitive), or null.
 * Earlier testing may have left several learners with one e-mail. The one with the most progress wins:
 * a course completion first, then a passed quiz, then the most completed lessons, then the newest record.
 */
function learner_find_for_resume(string $email): ?array
{
    return learner_best_match('LOWER(l.email) = LOWER(?)', trim($email));
}

/**
 * "Sambung Semula" with a full name (case-insensitive, spaces collapsed by normalize_name()).
 * Two different people can share a name, so when the name belongs to learners with more than one e-mail address,
 * nobody is resumed ('ambiguous' => true) and the learner is asked for their e-mail instead. Learners with one
 * e-mail but several records (earlier testing) are resolved like learner_find_for_resume().
 *
 * @return array{learner: ?array, ambiguous: bool}
 */
function learner_find_for_resume_by_name(string $fullName): array
{
    $stmt = db()->prepare('SELECT COUNT(DISTINCT LOWER(TRIM(email))) FROM learners WHERE full_name = ?');
    $stmt->execute([$fullName]);
    if ((int)$stmt->fetchColumn() > 1) {
        return ['learner' => null, 'ambiguous' => true];
    }
    return ['learner' => learner_best_match('l.full_name = ?', $fullName), 'ambiguous' => false];
}

/**
 * The learner matching $where (one placeholder) with the most progress: a course completion first, then a passed
 * quiz, then the most completed lessons, then the newest record.
 */
function learner_best_match(string $where, string $value): ?array
{
    $stmt = db()->prepare(
        'SELECT l.*,
                (SELECT COUNT(*) FROM completions c WHERE c.learner_id = l.id) AS resume_completions,
                (SELECT COUNT(DISTINCT a.quiz_key) FROM quiz_attempts a WHERE a.learner_id = l.id AND a.passed = 1) AS resume_passes,
                (SELECT COUNT(*) FROM lesson_progress p WHERE p.learner_id = l.id) AS resume_lessons
         FROM learners l
         WHERE ' . $where . '
         ORDER BY resume_completions DESC, resume_passes DESC, resume_lessons DESC, l.id DESC
         LIMIT 1'
    );
    $stmt->execute([$value]);
    $row = $stmt->fetch();
    if ($row === false) {
        return null;
    }
    unset($row['resume_completions'], $row['resume_passes'], $row['resume_lessons']);
    return $row;
}

/** Number of resume attempts since $since from this IP hash and for this e-mail hash. */
function resume_attempt_counts(string $ipHash, string $emailHash, string $since): array
{
    $stmt = db()->prepare('SELECT COUNT(*) FROM resume_attempts WHERE ip_hash = ? AND created_at >= ?');
    $stmt->execute([$ipHash, $since]);
    $ip = (int)$stmt->fetchColumn();
    $stmt = db()->prepare('SELECT COUNT(*) FROM resume_attempts WHERE email_hash = ? AND created_at >= ?');
    $stmt->execute([$emailHash, $since]);
    return ['ip' => $ip, 'email' => (int)$stmt->fetchColumn()];
}

/** Record a resume attempt and drop attempts older than one day. */
function resume_attempt_record(string $ipHash, string $emailHash): void
{
    db()->prepare('DELETE FROM resume_attempts WHERE created_at < ?')
        ->execute([date('Y-m-d H:i:s', time() - 86400)]);
    db()->prepare('INSERT INTO resume_attempts (ip_hash, email_hash, created_at) VALUES (?, ?, ?)')
        ->execute([$ipHash, $emailHash, now_str()]);
}

function progress_mark(int $learnerId, string $lessonKey): void
{
    $stmt = db()->prepare(
        'INSERT IGNORE INTO lesson_progress (learner_id, lesson_key, completed_at) VALUES (?, ?, ?)'
    );
    $stmt->execute([$learnerId, $lessonKey, now_str()]);
}

/** @return string[] completed lesson keys */
function progress_keys(int $learnerId): array
{
    $stmt = db()->prepare('SELECT lesson_key FROM lesson_progress WHERE learner_id = ?');
    $stmt->execute([$learnerId]);
    return array_map('strval', $stmt->fetchAll(PDO::FETCH_COLUMN));
}

/** Store a graded attempt (result from grade_quiz) of one quiz ($quizKey = quiz lesson key) and return its id. */
function attempt_create(int $learnerId, string $courseKey, string $quizKey, array $result): int
{
    $stmt = db()->prepare(
        'INSERT INTO quiz_attempts (learner_id, course_key, quiz_key, correct_count, total_questions, score_percent, passed, answers_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $learnerId,
        $courseKey,
        $quizKey,
        (int)$result['correct'],
        (int)$result['total'],
        number_format((float)$result['percent'], 2, '.', ''),
        $result['passed'] ? 1 : 0,
        json_encode($result['answers'], JSON_UNESCAPED_UNICODE),
        now_str(),
    ]);
    return (int)db()->lastInsertId();
}

/** An attempt by id, only if it belongs to the learner. */
function attempt_find(int $id, int $learnerId): ?array
{
    $stmt = db()->prepare('SELECT * FROM quiz_attempts WHERE id = ? AND learner_id = ?');
    $stmt->execute([$id, $learnerId]);
    $row = $stmt->fetch();
    return $row === false ? null : $row;
}

function attempt_latest_passed(int $learnerId, string $courseKey): ?array
{
    $stmt = db()->prepare(
        'SELECT * FROM quiz_attempts WHERE learner_id = ? AND course_key = ? AND passed = 1 ORDER BY id DESC LIMIT 1'
    );
    $stmt->execute([$learnerId, $courseKey]);
    $row = $stmt->fetch();
    return $row === false ? null : $row;
}

/** Number of attempts of one quiz. */
function attempt_count(int $learnerId, string $courseKey, string $quizKey): int
{
    $stmt = db()->prepare('SELECT COUNT(*) FROM quiz_attempts WHERE learner_id = ? AND course_key = ? AND quiz_key = ?');
    $stmt->execute([$learnerId, $courseKey, $quizKey]);
    return (int)$stmt->fetchColumn();
}

/** @return string[] quiz keys with at least one passed attempt (may include the legacy 'kuiz-akhir') */
function quiz_passed_keys(int $learnerId, string $courseKey): array
{
    $stmt = db()->prepare('SELECT DISTINCT quiz_key FROM quiz_attempts WHERE learner_id = ? AND course_key = ? AND passed = 1');
    $stmt->execute([$learnerId, $courseKey]);
    return array_map('strval', $stmt->fetchAll(PDO::FETCH_COLUMN));
}

function completion_find(int $learnerId, string $courseKey): ?array
{
    $stmt = db()->prepare('SELECT * FROM completions WHERE learner_id = ? AND course_key = ?');
    $stmt->execute([$learnerId, $courseKey]);
    $row = $stmt->fetch();
    return $row === false ? null : $row;
}

/**
 * Create the learner's completion with a unique certificate code.
 * If one already exists it is returned unchanged (the original date is kept).
 */
function completion_create(int $learnerId, string $courseKey, int $attemptId): array
{
    $existing = completion_find($learnerId, $courseKey);
    if ($existing !== null) {
        return $existing;
    }
    $stmt = db()->prepare(
        'INSERT INTO completions (learner_id, course_key, quiz_attempt_id, certificate_code, completed_at)
         VALUES (?, ?, ?, ?, ?)'
    );
    for ($try = 1; $try <= 3; $try++) {
        $code = 'NADI-' . strtoupper(bin2hex(random_bytes(5)));
        try {
            $stmt->execute([$learnerId, $courseKey, $attemptId, $code, now_str()]);
            return completion_find($learnerId, $courseKey);
        } catch (PDOException $ex) {
            if ($ex->getCode() !== '23000') {
                throw $ex;
            }
            // Either a concurrent request completed first, or the code collided.
            $existing = completion_find($learnerId, $courseKey);
            if ($existing !== null) {
                return $existing;
            }
            if ($try === 3) {
                throw $ex;
            }
        }
    }
    throw new RuntimeException('Could not create completion.');
}

// ---- Admin panel (src/admin.php, public/admin.php) ----

/**
 * FROM/WHERE for the admin learner list and its parameters (the first one is the course key).
 * $status: '' (all), 'sijil' (has a certificate) or 'belum' (no certificate yet).
 */
function admin_learner_query(string $courseKey, string $search, string $status, string $negeri = '', string $nadiName = '', string $dateFrom = '', string $dateTo = ''): array
{
    $sql = ' FROM learners l
        LEFT JOIN completions c ON c.learner_id = l.id AND c.course_key = ?
        LEFT JOIN quiz_attempts a ON a.id = c.quiz_attempt_id
        WHERE 1 = 1';
    $params = [$courseKey];
    if ($search !== '') {
        $like = '%' . addcslashes($search, '\\%_') . '%';
        $sql .= " AND (l.full_name LIKE ? OR l.email LIKE ? OR l.nadi_centre LIKE ? OR CONCAT(l.full_name, ' ', l.full_name) LIKE ?)";
        array_push($params, $like, $like, $like, $like);
    }
    if ($status === 'sijil') {
        $sql .= ' AND c.id IS NOT NULL';
    } elseif ($status === 'belum') {
        $sql .= ' AND c.id IS NULL';
    }
    if ($negeri !== '') {
        $sql .= ' AND l.nadi_state = ?';
        $params[] = $negeri;
    }
    if ($nadiName !== '') {
        $sql .= ' AND l.nadi_centre = ?';
        $params[] = $nadiName;
    }
    if ($dateFrom !== '') {
        $sql .= ' AND l.created_at >= ?';
        $params[] = $dateFrom . ' 00:00:00';
    }
    if ($dateTo !== '') {
        $sql .= ' AND l.created_at <= ?';
        $params[] = $dateTo . ' 23:59:59';
    }
    return [$sql, $params];
}

function admin_learners_count(string $courseKey, string $search, string $status, array $filters = []): int
{
    $negeri   = (string)($filters['negeri'] ?? '');
    $nadiName = (string)($filters['nadi'] ?? '');
    $dateFrom = (string)($filters['date_from'] ?? '');
    $dateTo   = (string)($filters['date_to'] ?? '');
    [$sql, $params] = admin_learner_query($courseKey, $search, $status, $negeri, $nadiName, $dateFrom, $dateTo);
    $stmt = db()->prepare('SELECT COUNT(*)' . $sql);
    $stmt->execute($params);
    return (int)$stmt->fetchColumn();
}

/** Learners (newest first) with certificate_code, certificate_at and certificate_quiz (quiz key of the completion). */
function admin_learners_find(string $courseKey, string $search, string $status, int $limit, int $offset, array $filters = []): array
{
    $negeri   = (string)($filters['negeri'] ?? '');
    $nadiName = (string)($filters['nadi'] ?? '');
    $dateFrom = (string)($filters['date_from'] ?? '');
    $dateTo   = (string)($filters['date_to'] ?? '');
    [$sql, $params] = admin_learner_query($courseKey, $search, $status, $negeri, $nadiName, $dateFrom, $dateTo);
    $stmt = db()->prepare(
        'SELECT l.*, c.certificate_code, c.completed_at AS certificate_at, a.quiz_key AS certificate_quiz' . $sql
        . ' ORDER BY l.id DESC LIMIT ' . max(1, $limit) . ' OFFSET ' . max(0, $offset)
    );
    $stmt->execute($params);
    return $stmt->fetchAll();
}

/** Distinct negeri and nadi_name values for the admin filter dropdowns. */
function admin_filter_options(): array
{
    $stmt = db()->prepare('SELECT DISTINCT nadi_state FROM learners WHERE nadi_state IS NOT NULL AND nadi_state <> \'\' ORDER BY nadi_state');
    $stmt->execute();
    $negeri = array_map('strval', $stmt->fetchAll(PDO::FETCH_COLUMN));

    $stmt = db()->prepare('SELECT DISTINCT nadi_centre FROM learners WHERE nadi_centre IS NOT NULL AND nadi_centre <> \'\' ORDER BY nadi_centre');
    $stmt->execute();
    $nadiNames = array_map('strval', $stmt->fetchAll(PDO::FETCH_COLUMN));

    return ['negeri' => $negeri, 'nadi_names' => $nadiNames];
}

/**
 * Completed lessons, passed quiz keys and attempt counts for some learners.
 * @param int[] $ids
 * @return array<int, array{lessons: string[], passed: string[], attempts: int}>
 */
function admin_progress_for(array $ids, string $courseKey): array
{
    $ids = array_values(array_unique(array_map('intval', $ids)));
    if ($ids === []) {
        return [];
    }
    $out = array_fill_keys($ids, ['lessons' => [], 'passed' => [], 'attempts' => 0]);
    $in = implode(',', array_fill(0, count($ids), '?'));
    $stmt = db()->prepare("SELECT learner_id, lesson_key FROM lesson_progress WHERE learner_id IN ($in)");
    $stmt->execute($ids);
    foreach ($stmt->fetchAll() as $r) {
        $out[(int)$r['learner_id']]['lessons'][] = (string)$r['lesson_key'];
    }
    $stmt = db()->prepare(
        "SELECT learner_id, quiz_key, MAX(passed) AS passed, COUNT(*) AS n FROM quiz_attempts
         WHERE course_key = ? AND learner_id IN ($in) GROUP BY learner_id, quiz_key"
    );
    $stmt->execute(array_merge([$courseKey], $ids));
    foreach ($stmt->fetchAll() as $r) {
        $id = (int)$r['learner_id'];
        $out[$id]['attempts'] += (int)$r['n'];
        if ((int)$r['passed'] === 1) {
            $out[$id]['passed'][] = (string)$r['quiz_key'];
        }
    }
    return $out;
}

/**
 * Totals for the admin dashboard.
 * @param array<string, string[]> $trackLessonKeys track => lesson keys (a learner "started" a track with one done)
 */
function admin_counts(string $courseKey, string $since, array $trackLessonKeys, array $filters = []): array
{
    $negeri   = (string)($filters['negeri'] ?? '');
    $nadiName = (string)($filters['nadi'] ?? '');
    $dateFrom = (string)($filters['date_from'] ?? '');
    $dateTo   = (string)($filters['date_to'] ?? '');

    // Build a reusable learner filter clause for queries that join learners.
    $learnerWhere = '';
    $learnerParams = [];
    if ($negeri !== '') {
        $learnerWhere .= ' AND l.nadi_state = ?';
        $learnerParams[] = $negeri;
    }
    if ($nadiName !== '') {
        $learnerWhere .= ' AND l.nadi_centre = ?';
        $learnerParams[] = $nadiName;
    }
    if ($dateFrom !== '') {
        $learnerWhere .= ' AND l.created_at >= ?';
        $learnerParams[] = $dateFrom . ' 00:00:00';
    }
    if ($dateTo !== '') {
        $learnerWhere .= ' AND l.created_at <= ?';
        $learnerParams[] = $dateTo . ' 23:59:59';
    }

    $count = static function (string $sql, array $params = []): int {
        $stmt = db()->prepare($sql);
        $stmt->execute($params);
        return (int)$stmt->fetchColumn();
    };

    if ($learnerWhere !== '') {
        $totalLearners = $count(
            'SELECT COUNT(*) FROM learners l WHERE 1=1' . $learnerWhere,
            $learnerParams
        );
        $newLearners = $count(
            'SELECT COUNT(*) FROM learners l WHERE l.created_at >= ?' . $learnerWhere,
            array_merge([$since], $learnerParams)
        );
    } else {
        $totalLearners = $count('SELECT COUNT(*) FROM learners');
        $newLearners = $count('SELECT COUNT(*) FROM learners WHERE created_at >= ?', [$since]);
    }

    $started = [];
    foreach ($trackLessonKeys as $track => $keys) {
        if ($keys === []) {
            $started[$track] = 0;
        } elseif ($learnerWhere !== '') {
            $in = implode(',', array_fill(0, count($keys), '?'));
            $started[$track] = $count(
                "SELECT COUNT(DISTINCT p.learner_id) FROM lesson_progress p JOIN learners l ON l.id = p.learner_id WHERE p.lesson_key IN ($in)" . $learnerWhere,
                array_merge($keys, $learnerParams)
            );
        } else {
            $in = implode(',', array_fill(0, count($keys), '?'));
            $started[$track] = $count(
                "SELECT COUNT(DISTINCT learner_id) FROM lesson_progress WHERE lesson_key IN ($in)",
                $keys
            );
        }
    }

    if ($learnerWhere !== '') {
        $stmt = db()->prepare(
            'SELECT a.quiz_key, COUNT(*) AS n FROM completions c
             LEFT JOIN quiz_attempts a ON a.id = c.quiz_attempt_id
             JOIN learners l ON l.id = c.learner_id
             WHERE c.course_key = ? AND 1=1' . $learnerWhere . ' GROUP BY a.quiz_key'
        );
        $stmt->execute(array_merge([$courseKey], $learnerParams));
    } else {
        $stmt = db()->prepare(
            'SELECT a.quiz_key, COUNT(*) AS n FROM completions c LEFT JOIN quiz_attempts a ON a.id = c.quiz_attempt_id
             WHERE c.course_key = ? GROUP BY a.quiz_key'
        );
        $stmt->execute([$courseKey]);
    }
    $certificates = [];
    foreach ($stmt->fetchAll() as $r) {
        $certificates[(string)($r['quiz_key'] ?? '')] = (int)$r['n'];
    }
    return [
        'learners'     => $totalLearners,
        'learners_new' => $newLearners,
        'started'      => $started,
        'certificates' => $certificates,
    ];
}

/** Per quiz key: attempts, passes, learners who tried and learners who passed. */
function admin_quiz_counts(string $courseKey): array
{
    $stmt = db()->prepare(
        'SELECT quiz_key, COUNT(*) AS attempts, SUM(passed) AS passes, COUNT(DISTINCT learner_id) AS learners,
                COUNT(DISTINCT CASE WHEN passed = 1 THEN learner_id END) AS passed_learners
         FROM quiz_attempts WHERE course_key = ? GROUP BY quiz_key'
    );
    $stmt->execute([$courseKey]);
    $out = [];
    foreach ($stmt->fetchAll() as $r) {
        $out[(string)$r['quiz_key']] = array_map('intval', $r);
    }
    return $out;
}

/** quiz_key and answers_json of the latest attempts, for the "most often wrong" questions. */
function admin_recent_answers(string $courseKey, int $limit): array
{
    $stmt = db()->prepare('SELECT quiz_key, answers_json FROM quiz_attempts WHERE course_key = ? ORDER BY id DESC LIMIT ' . max(1, $limit));
    $stmt->execute([$courseKey]);
    return $stmt->fetchAll();
}

/** A completion with learner names, looked up by certificate code. */
function completion_find_by_code(string $code): ?array
{
    $stmt = db()->prepare(
        'SELECT c.*, l.full_name, l.first_name, l.last_name
         FROM completions c JOIN learners l ON l.id = c.learner_id
         WHERE c.certificate_code = ?'
    );
    $stmt->execute([$code]);
    $row = $stmt->fetch();
    return $row === false ? null : $row;
}

/** Stats from external_enrollments table (imported from platform CSV). Returns empty array if table does not exist. */
function external_enrollment_stats(): array
{
    try {
        $pdo = db();
        $row = $pdo->query(
            'SELECT COUNT(*) AS total,
                    SUM(has_certificate = 1) AS certificates,
                    SUM(completed_at IS NOT NULL) AS completed,
                    SUM(completed_at IS NULL) AS in_progress
             FROM external_enrollments'
        )->fetch();
        return $row === false ? [] : [
            'total'        => (int)$row['total'],
            'certificates' => (int)$row['certificates'],
            'completed'    => (int)$row['completed'],
            'in_progress'  => (int)$row['in_progress'],
        ];
    } catch (\Exception $e) {
        return [];
    }
}

/** Fetch paginated rows from external_enrollments. Returns empty array if table does not exist. */
function external_enrollment_rows(int $limit, int $offset, string $search = '', string $status = ''): array
{
    try {
        $pdo = db();
        $where = ['1=1'];
        $params = [];
        if ($search !== '') {
            $where[] = '(first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)';
            $s = '%' . $search . '%';
            $params[] = $s; $params[] = $s; $params[] = $s;
        }
        if ($status === 'completed') {
            $where[] = 'completed_at IS NOT NULL';
        } elseif ($status === 'pending') {
            $where[] = 'completed_at IS NULL';
        }
        $sql = 'SELECT * FROM external_enrollments WHERE ' . implode(' AND ', $where)
             . ' ORDER BY enrolled_at DESC LIMIT ' . (int)$limit . ' OFFSET ' . (int)$offset;
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    } catch (\Exception $e) {
        return [];
    }
}

/** Count rows in external_enrollments matching search/status. */
function external_enrollment_count(string $search = '', string $status = ''): int
{
    try {
        $pdo = db();
        $where = ['1=1'];
        $params = [];
        if ($search !== '') {
            $where[] = '(first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)';
            $s = '%' . $search . '%';
            $params[] = $s; $params[] = $s; $params[] = $s;
        }
        if ($status === 'completed') {
            $where[] = 'completed_at IS NOT NULL';
        } elseif ($status === 'pending') {
            $where[] = 'completed_at IS NULL';
        }
        $sql = 'SELECT COUNT(*) FROM external_enrollments WHERE ' . implode(' AND ', $where);
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        return (int)$stmt->fetchColumn();
    } catch (\Exception $e) {
        return 0;
    }
}
