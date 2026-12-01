/*
 * NADI LMS static preview (GitHub Pages draft).
 * Mirrors the PHP portal's flow with no backend: state lives in the browser only
 * (sessionStorage, or localStorage when "Ingat saya" is ticked).
 * Content below is copied from content/course.php and content/quiz.php; slide images
 * are copies of public/assets/slides/ in docs/assets/slides/ (relative paths, so /nadi/ works).
 */
(function () {
  'use strict';
  // The drawer CSS (course sidebar below 960px) applies only under html.js, as in views/layout.php.
  document.documentElement.classList.add('js');

  // ---- Content (keep in sync with content/course.php, content/self-learning.php and content/quiz.php) ----
  // E-Learning track (slides).
  var COURSE = {
    key: 'ai-essentials',
    title: 'Malaysia AWS AI Essentials',
    track: 'e-learning',
    trackTitle: 'E-Learning',
    sections: [
      { key: 'video-pengenalan', title: 'Video Pengenalan Program', lessons: [
        { key: 'video-pengenalan', title: 'Video Pengenalan Program', type: 'video', youtube: 'dQw4w9WgXcQ', duration: 300 }
      ] },
      { key: 'pengenalan', title: 'Pengenalan', lessons: [
        { key: 'pengenalan', title: 'Pengenalan', type: 'presentation', slides: [
          { title: 'AI Untuk Komuniti', image: 'assets/slides/page-01.webp' },
          { title: 'Rakan Strategik Program: AWS', image: 'assets/slides/page-07.webp' }
        ] }
      ] },
      { key: 'modul-1', title: 'Modul 1: Kesedaran AI & Keyakinan Digital', lessons: [
        { key: 'modul-1-pengenalan', title: 'Pengenalan AI', type: 'presentation', slides: [
          { title: 'Modul 1: Kesedaran AI & Keyakinan Digital', image: 'assets/slides/page-08.webp' },
          { title: 'Apakah Itu Kecerdasan Buatan (AI)?', image: 'assets/slides/page-09.webp' },
          { title: 'AI Bukan Pengganti Kita, Tapi Pembantu Kita', image: 'assets/slides/page-10.webp' }
        ] },
        { key: 'kuiz-modul-1', title: 'Kuiz Modul 1', type: 'quiz', quiz: 'modul-1' }
      ] },
      { key: 'modul-2', title: 'Modul 2: Asas AI', lessons: [
        { key: 'modul-2-pengenalan', title: 'Asas AI', type: 'presentation', slides: [
          { title: 'Modul 2: Asas AI', image: 'assets/slides/page-11.webp' },
          { title: 'Macam Mana AI Belajar?', image: 'assets/slides/page-12.webp' },
          { title: 'Apakah Itu AI Generatif?', image: 'assets/slides/page-13.webp' },
          { title: '\'Perangai\' Pekerja Baru AI Kita', image: 'assets/slides/page-14.webp' }
        ] },
        { key: 'kuiz-modul-2', title: 'Kuiz Modul 2', type: 'quiz', quiz: 'modul-2' }
      ] },
      { key: 'modul-3', title: 'Modul 3: Kemahiran Praktikal AI', lessons: [
        { key: 'modul-3-pengenalan', title: 'Kemahiran Praktikal AI', type: 'presentation', slides: [
          { title: 'Modul 3: Kemahiran Praktikal AI untuk Pembelajaran & Kerjaya', image: 'assets/slides/page-15.webp' },
          { title: 'Apa Itu "AI Prompt"?', image: 'assets/slides/page-16.webp' },
          { title: 'Mengapa Arahan yang Jelas Sangat Penting?', image: 'assets/slides/page-17.webp' },
          { title: 'Selesaikan Masalah dengan Formula KOPI!', image: 'assets/slides/page-18.webp' },
          { title: '4 Ramuan Rahsia dalam Secawan KOPI', image: 'assets/slides/page-19.webp' },
          { title: 'Transformasi Prompt: Pemasaran Tudung Raya', image: 'assets/slides/page-20.webp' },
          { title: '3 Peranan Utama AI untuk Bisnes Anda', image: 'assets/slides/page-21.webp' },
          { title: 'Latihan Berkumpulan: Selesaikan Krisis \'Sales Turun\' (bisnes.ai)', image: 'assets/slides/page-22.webp' },
          { title: 'Latihan Berkumpulan: Selesaikan Krisis \'Sales Turun\' (3 Langkah)', image: 'assets/slides/page-23.webp' }
        ] },
        { key: 'kuiz-modul-3', title: 'Kuiz Modul 3', type: 'quiz', quiz: 'modul-3' }
      ] },
      { key: 'modul-4', title: 'Modul 4: AI untuk Perniagaan Mikro & Produktiviti', lessons: [
        { key: 'modul-4-pengenalan', title: 'AI untuk Perniagaan Mikro', type: 'presentation', slides: [
          { title: 'Modul 4: AI untuk Perniagaan Mikro & Produktiviti', image: 'assets/slides/page-24.webp' },
          { title: 'Janji 45 Minit Anda', image: 'assets/slides/page-25.webp' },
          { title: 'Langkah 1: Jana Idea Perniagaan', image: 'assets/slides/page-26.webp' },
          { title: 'Langkah 1: Jana Idea Perniagaan (Kanvas Model Perniagaan)', image: 'assets/slides/page-27.webp' },
          { title: 'Langkah 2: Tulis Copywriting Media Sosial', image: 'assets/slides/page-28.webp' },
          { title: 'Langkah 2: Tulis Copywriting Media Sosial (Prompt KOPI)', image: 'assets/slides/page-29.webp' },
          { title: 'Langkah 4: Visual Poster', image: 'assets/slides/page-30.webp' },
          { title: 'Langkah 4: Visual Poster (Contoh Prompt)', image: 'assets/slides/page-31.webp' },
          { title: 'Langkah 5: Komunikasi Pelanggan Profesional', image: 'assets/slides/page-32.webp' },
          { title: 'Langkah 6: Skrip Video Promosi (30 Saat)', image: 'assets/slides/page-33.webp' },
          { title: 'Langkah 6: Skrip Video Promosi (Prompt KOPI)', image: 'assets/slides/page-34.webp' },
          { title: 'Jom Hasilkan Aplikasi (PartyRock)', image: 'assets/slides/page-35.webp' }
        ] },
        { key: 'kuiz-modul-4', title: 'Kuiz Modul 4', type: 'quiz', quiz: 'modul-4' }
      ] },
      { key: 'modul-5', title: 'Modul 5: AI Bertanggungjawab & Kesediaan Masa Hadapan', lessons: [
        { key: 'modul-5-pengenalan', title: 'AI Bertanggungjawab', type: 'presentation', slides: [
          { title: 'Modul 5: AI Bertanggungjawab & Kesediaan Masa Hadapan', image: 'assets/slides/page-36.webp' },
          { title: '4 Tanda Amaran: Gunakan S.T.O.P', image: 'assets/slides/page-37.webp' },
          { title: 'Berhenti. Semak. Sahkan.', image: 'assets/slides/page-38.webp' },
          { title: 'Jana Pendapatan Tambahan dengan Bantuan AI', image: 'assets/slides/page-39.webp' },
          { title: 'Apa Maksud \'Kerja Freelance\'?', image: 'assets/slides/page-40.webp' },
          { title: 'Kenali 4 Alat AI yang Akan Membantu Anda', image: 'assets/slides/page-41.webp' },
          { title: 'Teruskan Pembelajaran Anda Selepas Bengkel Ini', image: 'assets/slides/page-42.webp' }
        ] },
        { key: 'kuiz-modul-5', title: 'Kuiz Modul 5', type: 'quiz', quiz: 'modul-5' }
      ] },
      { key: 'penutup', title: 'Penutup', bonus: true, lessons: [
        { key: 'penutup', title: 'Penutup', type: 'presentation', slides: [
          { title: 'Terima Kasih', image: 'assets/slides/page-45.webp' }
        ] }
      ] }
    ]
  };

  var INTRO_VIDEO_YOUTUBE = 'dQw4w9WgXcQ'; // TODO: tukar kepada YouTube ID video pengenalan sebenar
  // ---- Tracks and course helpers (src/Course.php) ----
  // Only E-Learning now; Self-Learning removed per manager request.
  var QUIZ = {
    passMark: 75,
    quizzes: {
      'modul-1': { title: 'Kuiz Modul 1', questions: [
        { id: 'q1', text: 'Apakah maksud singkatan "AI"?', answer: 'b',
          explanation: 'AI ialah singkatan bahasa Inggeris bagi teknologi yang membolehkan komputer melakukan tugas yang biasanya memerlukan kecerdasan manusia, seperti memahami bahasa dan membuat keputusan.',
          options: { a: 'Automasi Internet', b: 'Kecerdasan Buatan (Artificial Intelligence)', c: 'Aplikasi Interaktif', d: 'Analisis Imej' } },
        { id: 'q2', text: 'Antara berikut, yang manakah contoh penggunaan AI dalam kehidupan harian?', answer: 'c',
          explanation: 'AI belajar daripada tingkah laku pengguna. Contohnya, aplikasi yang memilih kandungan untuk anda berdasarkan apa yang anda tonton sebelum ini. Alat yang hanya melakukan satu fungsi tetap tidak menggunakan AI.',
          options: { a: 'Kalkulator biasa', b: 'Lampu suluh', c: 'Cadangan video di aplikasi penstriman', d: 'Jam dinding' } },
        { id: 'q3', text: 'Apakah langkah terbaik untuk meningkatkan keyakinan digital?', answer: 'c',
          explanation: 'Keyakinan digital dibina sedikit demi sedikit dengan mencuba sendiri alat baharu secara selamat, bukan dengan mengelak teknologi atau bergantung kepada orang lain.',
          options: { a: 'Mengelak semua teknologi baharu', b: 'Berkongsi kata laluan dengan rakan', c: 'Belajar dan mencuba alat digital secara berperingkat', d: 'Hanya bergantung kepada orang lain' } }
      ] },
      'modul-2': { title: 'Kuiz Modul 2', questions: [
        { id: 'q4', text: 'Pembelajaran mesin (machine learning) ialah...', answer: 'a',
          explanation: 'Dalam pembelajaran mesin, komputer mengenal pasti corak daripada banyak contoh, bukan diprogram langkah demi langkah untuk setiap keadaan.',
          options: { a: 'Cabang AI di mana komputer belajar daripada data', b: 'Proses membaiki mesin rosak', c: 'Kursus menaip pantas', d: 'Perisian antivirus' } },
        { id: 'q5', text: 'Apakah yang diperlukan oleh model AI untuk belajar?', answer: 'b',
          explanation: 'Model AI belajar dengan melihat banyak contoh. Contoh-contoh itulah yang dipanggil data. Tanpanya, model tidak dapat belajar apa-apa.',
          options: { a: 'Elektrik sahaja', b: 'Data', c: 'Kertas', d: 'Tiada apa-apa' } }
      ] },
      'modul-3': { title: 'Kuiz Modul 3', questions: [
        { id: 'q6', text: 'Apakah "prompt" dalam konteks alat AI generatif?', answer: 'a',
          explanation: 'Prompt ialah apa yang anda taip atau sebut kepada alat AI untuk memberitahunya apa yang anda mahu.',
          options: { a: 'Arahan atau soalan yang diberikan kepada AI', b: 'Jenis virus komputer', c: 'Butang untuk menutup aplikasi', d: 'Kabel sambungan internet' } },
        { id: 'q7', text: 'Bagaimanakah cara terbaik untuk mendapatkan jawapan yang lebih tepat daripada AI?', answer: 'b',
          explanation: 'AI hanya tahu apa yang anda beritahu. Ingat formula KOPI: arahan yang jelas bersama latar belakang yang cukup menghasilkan jawapan yang lebih tepat.',
          options: { a: 'Menulis arahan yang ringkas tetapi kabur', b: 'Memberikan arahan yang jelas dan konteks yang mencukupi', c: 'Menggunakan huruf besar sahaja', d: 'Bertanya soalan yang sama berulang kali tanpa perubahan' } }
      ] },
      'modul-4': { title: 'Kuiz Modul 4', questions: [
        { id: 'q8', text: 'Bagaimanakah AI boleh membantu perniagaan mikro?', answer: 'b',
          explanation: 'AI membantu usahawan menjimatkan masa, contohnya menulis kapsyen, menghasilkan poster dan skrip promosi. Ia tidak menggantikan pelanggan dan tidak menjamin keuntungan.',
          options: { a: 'Menggantikan semua pelanggan', b: 'Menghasilkan kandungan pemasaran dan menjimatkan masa', c: 'Menghapuskan keperluan menyimpan rekod', d: 'Menjamin keuntungan setiap bulan' } }
      ] },
      'modul-5': { title: 'Kuiz Modul 5', questions: [
        { id: 'q9', text: 'Apakah yang perlu dilakukan sebelum berkongsi maklumat yang dihasilkan oleh AI?', answer: 'c',
          explanation: 'AI boleh tersilap atau mereka-reka maklumat. Gunakan S.T.O.P: berhenti, semak dan sahkan sebelum berkongsi.',
          options: { a: 'Terus kongsi tanpa semakan', b: 'Padam semua sumber', c: 'Semak ketepatan maklumat tersebut', d: 'Tukar fon tulisan' } },
        { id: 'q10', text: 'Antara berikut, yang manakah amalan AI yang bertanggungjawab?', answer: 'c',
          explanation: 'AI yang bertanggungjawab bermaksud menghormati privasi orang lain, tidak menyebarkan maklumat palsu dan tidak mempercayai output AI bulat-bulat.',
          options: { a: 'Memasukkan data peribadi orang lain tanpa izin', b: 'Menggunakan AI untuk menyebarkan berita palsu', c: 'Melindungi privasi dan menggunakan AI secara beretika', d: 'Mempercayai semua output AI sepenuhnya' } }
      ] },
      // Asks the questions of the listed module quizzes, in that order.
      'self-learning': { title: 'Kuiz Self-Learning', from: ['modul-1', 'modul-2', 'modul-3', 'modul-4', 'modul-5'] }
    }
  };
  Object.keys(QUIZ.quizzes).forEach(function (k) {
    var q = QUIZ.quizzes[k];
    if (q.from) q.questions = [].concat.apply([], q.from.map(function (f) { return QUIZ.quizzes[f].questions; }));
  });

  var ISSUER = 'NADI'; // PDF author only

  // Certificate template and field positions (mm on A4 landscape, font sizes in pt).
  // Keep in sync with content/certificate.php (template.png is a copy of
  // public/assets/certificate/template.png).
  var CERT = {
    template: 'assets/certificate/template.png',
    name: {
      patch: [104, 70, 88, 12],
      patch_color: [255, 255, 255],
      center_y: 76,
      max_width: 250,
      max_size: 26,
      min_size: 12,
      color: [11, 60, 110]
    },
    details: { x: 62, y: 155.5, line_height: 5, size: 8.5, color: [80, 80, 80] },
    date_label: 'Tarikh',
    code_label: 'No. Sijil'
  };
  var MONTHS = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];

  // ---- Tracks and course helpers (src/Course.php) ----
  // Only E-Learning now; Self-Learning removed per manager request.
  function makeTrack(c) {
    var lessons = [];
    c.sections.forEach(function (s) {
      s.lessons.forEach(function (l) { l.sectionKey = s.key; l.track = c.track; lessons.push(l); });
    });
    var quizLessons = lessons.filter(function (l) { return l.type === 'quiz'; });
    return { key: c.track, title: c.trackTitle, sections: c.sections, lessons: lessons,
      quizLessons: quizLessons, lastQuiz: quizLessons[quizLessons.length - 1] };
  }
  var TRACKS = [makeTrack(COURSE)];
  function trackByKey(key) {
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].key === key) return TRACKS[i];
    return null;
  }
  // The track the learner last opened (current_track() in src/helpers.php).
  function currentTrack() { return trackByKey(state.track) || TRACKS[0]; }
  function lessonByKey(key) {
    for (var t = 0; t < TRACKS.length; t++) {
      for (var i = 0; i < TRACKS[t].lessons.length; i++) if (TRACKS[t].lessons[i].key === key) return TRACKS[t].lessons[i];
    }
    return null;
  }
  function trackOf(lesson) { return trackByKey(lesson.track); }
  function nextLesson(key) {
    var l = lessonByKey(key);
    if (!l) return null;
    var list = trackOf(l).lessons;
    return list[list.indexOf(l) + 1] || null;
  }
  function sectionLessons(T, key) {
    return T.lessons.filter(function (l) { return l.sectionKey === key; });
  }
  function sectionIndex(T, key) {
    for (var i = 0; i < T.sections.length; i++) if (T.sections[i].key === key) return i;
    return -1;
  }
  // Attempts saved before the module quizzes have no quiz key: they were the old Kuiz Akhir (all 10 questions).
  var LEGACY_QUIZ_KEY = 'kuiz-akhir';
  function quizOf(lesson) { return QUIZ.quizzes[lesson.quiz]; }
  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return (h > 0 ? h + ':' + pad(m) : String(m)) + ':' + pad(s);
  }
  function lessonLabel(l) {
    if (l.type === 'quiz') return 'KUIZ - ' + quizOf(l).questions.length + ' SOALAN';
    if (l.type === 'video') return 'VIDEO - ' + formatDuration(l.duration);
    return 'PEMBENTANGAN';
  }
  function lessonIcon(l) { return l.type === 'quiz' ? 'quiz' : (l.type === 'video' ? 'video' : 'slides'); }
  // Passed quiz lessons of track T (key -> true). A completion (either track) or a passed legacy attempt counts
  // as all passed (Course::effectivePassed in src/Course.php).
  function passedSet(T) {
    var legacy = !!state.completion || state.attempts.some(function (a) {
      return a.passed && (!a.quiz || a.quiz === LEGACY_QUIZ_KEY);
    });
    var out = {};
    T.quizLessons.forEach(function (l) {
      if (legacy || state.attempts.some(function (a) { return a.passed && a.quiz === l.key; })) out[l.key] = true;
    });
    return out;
  }
  // Completed lessons; a passed quiz counts as completed (as in public/course.php).
  function doneSet(passed) {
    var out = {};
    Object.keys(state.done).forEach(function (k) { if (state.done[k]) out[k] = true; });
    Object.keys(passed).forEach(function (k) { out[k] = true; });
    return out;
  }
  function firstUnpassedQuiz(T, passed) {
    for (var i = 0; i < T.quizLessons.length; i++) if (!passed[T.quizLessons[i].key]) return T.quizLessons[i];
    return null;
  }
  function allQuizzesPassed(T, passed) { return firstUnpassedQuiz(T, passed) === null; }
  // Why a lesson of track T is locked ({ message, links }) or null when open. Same rules as Course::lockReason().
  function lockReason(T, lesson, done, passed) {
    if (!T.quizLessons.length) return null;
    var own = sectionIndex(T, lesson.sectionKey);
    var prevQuiz = null;
    T.quizLessons.forEach(function (q) { if (sectionIndex(T, q.sectionKey) < own) prevQuiz = q; });
    if (own > sectionIndex(T, T.lastQuiz.sectionKey)) {
      var first = firstUnpassedQuiz(T, passed);
      return first ? {
        message: T.quizLessons.length === 1 ? 'Penutup dibuka selepas anda lulus ' + T.quizLessons[0].title + '.'
          : 'Penutup dibuka selepas anda lulus kesemua kuiz modul (Modul 1 hingga Modul 5).',
        links: [first]
      } : null;
    }
    if (prevQuiz && !passed[prevQuiz.key]) {
      return { message: 'Modul ini dikunci. Sila lulus ' + prevQuiz.title + ' terlebih dahulu.', links: [prevQuiz] };
    }
    if (lesson.type === 'quiz') {
      var missing = sectionLessons(T, lesson.sectionKey).filter(function (l) { return l.type !== 'quiz' && !done[l.key]; });
      if (missing.length) {
        return {
          message: 'Sila lengkapkan semua pelajaran dalam ' + T.sections[own].title + ' sebelum menjawab kuiz ini.',
          links: missing
        };
      }
    }
    return null;
  }
  function currentLock(lesson) {
    var T = trackOf(lesson);
    var passed = passedSet(T);
    return lockReason(T, lesson, doneSet(passed), passed);
  }
  function percentDone(T, done) {
    return Math.round(T.lessons.filter(function (l) { return done[l.key]; }).length * 100 / T.lessons.length);
  }

  // ---- State ----
  // Same rules as the PHP portal: by default the learner is kept only for this browser session
  // (sessionStorage) and forgotten after IDLE_MS without activity. Only when "Ingat saya" was ticked
  // at registration (own device) is the state kept in localStorage, for REMEMBER_MS from registration.
  // There is no server, so "Sambung Semula" (resume by e-mail on another device) is not possible here.
  var STORE_KEY = 'nadi-lms-draft-v1';
  var IDLE_MS = 30 * 60 * 1000; // LEARNER_IDLE_MINUTES in src/helpers.php
  var REMEMBER_MS = 30 * 86400 * 1000; // LEARNER_COOKIE_DAYS in src/helpers.php
  function emptyState() {
    return { learner: null, done: {}, attempts: [], completion: null, remember: false, rememberUntil: 0, lastActive: 0,
      track: null, videoPos: {}, introSeen: false };
  }
  function storage(remember) {
    try { return remember ? window.localStorage : window.sessionStorage; } catch (e) { return null; }
  }
  function read(store) {
    try {
      var raw = store ? store.getItem(STORE_KEY) : null;
      var s = raw ? JSON.parse(raw) : null;
      return s && typeof s === 'object' ? s : null;
    } catch (e) {
      return null;
    }
  }
  function load() {
    var s = read(storage(false));
    var remember = false;
    if (!s) {
      var local = storage(true);
      s = read(local);
      remember = true;
      // Drop localStorage state saved before "Ingat saya" existed (no remember flag), and remembered
      // state past its 30 days, so a shared computer does not keep an earlier learner.
      if (s && (s.remember !== true || typeof s.rememberUntil !== 'number' || Date.now() > s.rememberUntil)) {
        try { local.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
        s = null;
      }
    }
    if (!s) return emptyState();
    return {
      learner: s.learner || null,
      done: s.done || {},
      attempts: Array.isArray(s.attempts) ? s.attempts : [],
      completion: s.completion || null,
      remember: remember,
      rememberUntil: remember ? s.rememberUntil : 0,
      lastActive: typeof s.lastActive === 'number' ? s.lastActive : 0,
      track: typeof s.track === 'string' ? s.track : null,
      videoPos: s.videoPos && typeof s.videoPos === 'object' ? s.videoPos : {}
    };
  }
  var state = load();
  function save() {
    state.lastActive = Date.now();
    var keep = storage(state.remember);
    var other = storage(!state.remember);
    try { if (keep) keep.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* private mode: keep in memory */ }
    try { if (other) other.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
  }
  function resetState() {
    state = emptyState();
    [storage(true), storage(false)].forEach(function (store) {
      try { if (store) store.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    });
  }
  // Forget a session-only learner who has been idle too long, or a remembered learner after 30 days.
  // Returns true when that happened.
  function expireIfIdle() {
    if (!state.learner) return false;
    var expired = state.remember ? Date.now() > state.rememberUntil : Date.now() - state.lastActive > IDLE_MS;
    if (expired) {
      resetState();
      return true;
    }
    return false;
  }
  // Activity without a route change (slide navigation, answering the quiz) also keeps the learner
  // active, like the keep-alive in public/assets/js/course.js.
  function touch() {
    if (!state.learner || Date.now() - state.lastActive < 60 * 1000) return;
    if (expireIfIdle()) { go('#/daftar'); return; }
    save();
  }
  ['click', 'keydown', 'pointerdown', 'touchstart', 'scroll', 'wheel', 'change'].forEach(function (type) {
    document.addEventListener(type, touch, { passive: true, capture: true });
  });
  // The real portal lets a learner continue on any device by entering their e-mail ("Sambung Semula").
  // This draft has no server, so it says so instead of pretending.
  var RESUME_DRAFT_NOTE = '"Sambung Semula" dengan nama penuh atau e-mel hanya berfungsi dalam portal sebenar. ' +
    'Draf ini tiada pelayan: kemajuan anda disimpan dalam pelayar ini sahaja dan tidak boleh disambung ' +
    'pada peranti atau pelayar lain.';
  var justSignedOut = false;
  function signOut() {
    resetState();
    justSignedOut = true;
    go('#/');
  }

  // ---- Utilities ----
  function e(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function formatDateMs(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    if (!m) return iso;
    return parseInt(m[3], 10) + ' ' + MONTHS[parseInt(m[2], 10) - 1] + ' ' + m[1];
  }
  function randomCode() {
    var bytes = new Uint8Array(5);
    window.crypto.getRandomValues(bytes);
    var hex = '';
    for (var i = 0; i < bytes.length; i++) hex += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
    return 'NADI-' + hex.toUpperCase();
  }
  // learner_name() in src/helpers.php: full_name, or first + last name in state saved by an older draft.
  function fullName() {
    if (!state.learner) return '';
    var l = state.learner;
    return String(l.full_name || '').trim() || (String(l.first_name || '').trim() + ' ' + String(l.last_name || '').trim()).trim();
  }
  function normalizeName(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function courseHref(key, slide) {
    return '#/kursus?lesson=' + encodeURIComponent(key) + (slide ? '&slide=' + slide : '');
  }
  function go(hash) {
    if (window.location.hash === hash) render(); else window.location.hash = hash;
  }

  // ---- Routing ----
  function parseHash() {
    var h = window.location.hash.replace(/^#/, '');
    var qi = h.indexOf('?');
    var path = qi === -1 ? h : h.slice(0, qi);
    var params = {};
    if (qi !== -1) {
      h.slice(qi + 1).split('&').forEach(function (pair) {
        if (!pair) return;
        var kv = pair.split('=');
        params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
      });
    }
    return { path: path || '/', params: params };
  }

  var app = document.getElementById('app');
  var viewerCtl = null; // slide viewer controller for keyboard navigation

  var activeVideo = null; // video player of the current page, stopped on every route change

  function render() {
    var r = parseHash();
    viewerCtl = null;
    if (activeVideo) {
      activeVideo.destroy();
      activeVideo = null;
    }
    document.body.className = '';
    if (!expireIfIdle() && state.learner) save();
    if (r.path === '/daftar') return renderRegister();
    if (r.path === '/pilih') {
      if (!state.learner) return go('#/daftar');
      return renderChoose();
    }
    if (r.path === '/video-intro') {
      if (!state.learner) return go('#/daftar');
      return renderVideoIntro();
    }
    if (r.path === '/kursus') {
      if (!state.learner) return go('#/daftar');
      return renderCourse(r.params);
    }
    if (r.path === '/sijil') {
      if (!state.learner) return go('#/daftar');
      var T = currentTrack();
      if (!state.completion) return go(courseHref((firstUnpassedQuiz(T, passedSet(T)) || T.lastQuiz).key));
      return renderCertificate();
    }
    if (r.path === '/admin') return renderAdminLogin();
    if (r.path === '/admin/dashboard') return renderAdminDashboard();
    return renderLanding();
  }

  // Inline SVG icons (decorative). Same paths and markup as icon() in views/icons.php.
  var ICONS = {
    alert: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 13.8-1.5 7.7 5-3 5 3-1.5-7.7"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    book: '<path d="M2 5a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v15a2 2 0 0 0-2-2H2z"/><path d="M22 5a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3v15a2 2 0 0 1 2-2h8z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2.5h6V4"/><path d="m9 13 2 2 4-4"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M19 13v8H5v-8M12 8v13"/><path d="M12 8H8a2.5 2.5 0 1 1 0-5c3 0 4 5 4 5zM12 8h4a2.5 2.5 0 1 0 0-5c-3 0-4 5-4 5z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5h.01"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><path d="M12 15v2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    prev: '<path d="m15 18-6-6 6-6"/>',
    quiz: '<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.6-2.8 2.6"/><path d="M12 16.8h.01"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 21v-5h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    slides: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/><path d="m10.5 8 4 2-4 2z"/>',
    user: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>',
    video: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"' +
      ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONS[name] || '') + '</svg>';
  }
  function initials() {
    if (!state.learner) return '';
    // name_initials() in src/helpers.php: first letters of the first two words.
    return fullName().split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }
  var BLOBS = '<img class="blob blob-tr" src="assets/img/blob-orange.svg" alt="" aria-hidden="true" width="487" height="354">' +
    '<img class="blob blob-bl" src="assets/img/blob-amber.svg" alt="" aria-hidden="true" width="425" height="309">';
  var CONFETTI = '<div class="confetti" aria-hidden="true">' + new Array(15).join('<i></i>') + '</div>';
  // "Dengan kerjasama" partner lockup (views/partners.php).
  function partners() {
    return '<div class="partner-lockup"><span class="partner-label">Dengan kerjasama</span>' +
      '<img class="partner-logo" src="assets/img/logo-aws.webp" alt="AWS" width="50" height="32">' +
      '<img class="partner-logo" src="assets/img/logo-pepperlabs.webp" alt="Pepper Labs" width="89" height="32"></div>';
  }
  function siteHeader() {
    return '<header class="site-header"><div class="site-header-inner">' +
      '<a class="site-logo" href="#/"><img src="assets/img/logo.svg" alt="NADI" width="108" height="36"></a>' +
      partners() +
      '<a class="btn btn-outline btn-sm site-admin-btn" href="#/admin" style="margin-left:auto">Admin</a>' +
      '</div></header>';
  }
  // Footer of views/layout.php. The draft has no verification page, so it has no verify link.
  function siteFooter() {
    return '<footer class="site-footer"><div class="container site-footer-inner">' + partners() +
      '<div class="site-footer-meta"><p class="site-footer-name">NADI LMS</p>' +
      '<p class="small">Kursus AI percuma untuk komuniti.</p></div></div></footer>';
  }
  function setPage(title, html) {
    document.title = (title ? title + ' | ' : '') + 'NADI LMS (Draf)';
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  // ---- Landing ----
  // Same markup as views/landing.php. The draft has no "Sambung Semula" form: its card explains why.
  var STEPS = [
    ['user', 'Daftar', 'Isi maklumat asas anda. Tiada akaun atau kata laluan.'],
    ['book', 'Belajar dengan slaid', 'Ikuti slaid setiap modul mengikut kadar anda, di telefon atau komputer.'],
    ['clipboard', 'Kuiz', 'Lulus kuiz dengan markah sekurang-kurangnya ' + QUIZ.passMark + '%. Cubaan tanpa had.'],
    ['award', 'Sijil', 'Muat turun sijil penyelesaian (PDF) dengan nama anda.']
  ];
  // "Kandungan Kursus" for E-Learning only, with 5+1 Bonus labelling.
  function contentSection() {
    var T = TRACKS[0];
    var moduleCount = COURSE.sections.filter(function (s) { return s.key.indexOf('modul') === 0; }).length;
    var bonusSeparator = false;
    var cards = T.sections.map(function (s) {
      var isModule = s.key.indexOf('modul-') === 0;
      var isIntro = s.key === 'pengenalan';
      var isBonus = !!s.bonus;
      var prefix = '';
      if (isBonus && !bonusSeparator) {
        bonusSeparator = true;
        prefix = '</ol><p class="bonus-separator"><span>+ 1 Bonus</span></p><ol class="module-grid module-grid-bonus">';
      }
      var badge = isModule ? e(s.key.slice(6)) : (isIntro ? 'Mula' : (isBonus ? icon('gift') : icon('flag')));
      return prefix + '<li class="module-card' + (isModule ? '' : (isIntro ? ' is-intro' : (isBonus ? ' is-bonus is-outro' : ' is-outro'))) + '">' +
        '<span class="module-badge" aria-hidden="true">' + badge + '</span>' +
        '<div class="module-body"><h4 class="module-title">' + e(s.title) + (isBonus ? ' <span class="bonus-badge">Bonus</span>' : '') + '</h4><ul class="chip-list">' +
        s.lessons.map(function (l) {
          return '<li class="chip' + (l.type === 'quiz' ? ' chip-quiz' : '') + '">' + icon(lessonIcon(l)) + e(lessonLabel(l)) + '</li>';
        }).join('') + '</ul></div></li>';
    }).join('');
    return '<p class="track-summary">' + icon('slides') + '<strong>E-Learning</strong> &mdash; Belajar dengan slaid. Ikuti slaid setiap modul mengikut kadar anda. Setiap modul ada kuiz pendek, dan modul seterusnya dibuka selepas anda lulus.</p>' +
      '<p class="module-count-label"><strong>' + moduleCount + ' Modul + 1 Bonus</strong></p>' +
      '<ol class="module-grid">' + cards + '</ol>';
  }
  // Track description (track_info() in views/tracks.php). Only E-Learning now.
  function trackInfo(T) {
    var questions = T.quizLessons.reduce(function (n, q) { return n + quizOf(q).questions.length; }, 0);
    return { icon: 'slides', tagline: 'Belajar dengan slaid',
      text: 'Ikuti slaid setiap modul mengikut kadar anda. Setiap modul ada kuiz pendek, dan modul seterusnya dibuka selepas anda lulus.',
      facts: [T.quizLessons.length + ' modul', T.quizLessons.length + ' kuiz, ' + questions + ' soalan'],
      cta: 'E-Learning' };
  }
  function renderLanding() {
    var moduleCount = COURSE.sections.filter(function (s) { return s.key.indexOf('modul') === 0; }).length;
    var steps = STEPS.map(function (s, i) {
      return '<li class="step"><span class="step-icon">' + icon(s[0]) + '<span class="step-num">' + (i + 1) + '</span></span>' +
        '<h3>' + e(s[1]) + '</h3><p>' + e(s[2]) + '</p></li>';
    }).join('');
    var actions;
    if (state.learner) {
      actions = '<div class="greeting-card"><span class="avatar" aria-hidden="true">' + e(initials()) + '</span>' +
        '<p>Selamat kembali, <strong>' + e(fullName()) + '</strong>.</p></div>' +
        '<div class="hero-actions"><a class="btn btn-primary btn-lg" href="#/pilih">Teruskan Kursus ' + icon('arrow') + '</a>' +
        '<button type="button" class="btn-link" id="reset-btn">Bukan anda? Mula semula</button></div>';
    } else {
      actions = (justSignedOut ? '<div class="alert alert-success" role="status">Anda telah keluar. Maklumat anda tidak lagi dipaparkan pada peranti ini.</div>' : '') +
        '<div class="hero-actions"><a class="btn btn-primary btn-lg" href="#/daftar">Daftar Sekarang ' + icon('arrow') + '</a></div>' +
        '<p class="hero-note">Tiada akaun atau kata laluan diperlukan. Hanya isi maklumat asas anda.</p>';
    }
    var resumeCard = state.learner ? '' :
      '<section class="section" id="sambung-semula"><div class="container"><div class="card resume-card">' +
      '<div class="resume-copy"><span class="resume-icon">' + icon('refresh') + '</span><h2>Sambung Semula</h2>' +
      '<p class="muted">Dalam portal sebenar, anda boleh menyambung kemajuan, kuiz dan sijil anda dengan nama penuh atau e-mel anda.</p></div>' +
      '<div class="resume-body"><p class="alert alert-info">' + RESUME_DRAFT_NOTE + '</p></div>' +
      '</div></div></section>';
    setPage('', siteHeader() +
      '<main class="landing"><section class="hero">' + BLOBS +
      '<div class="container hero-grid"><div class="hero-copy">' +
      '<p class="eyebrow">Kursus Dalam Talian NADI</p>' +
      '<h1>' + e(COURSE.title) + '</h1>' +
      '<span class="dots" aria-hidden="true"></span>' +
      '<p class="lead">Pelajari asas kecerdasan buatan (AI) secara percuma mengikut kadar anda sendiri. ' +
      'Ikuti slaid ' + moduleCount + ' modul, lulus kuiz di hujung setiap modul. Dapatkan markah sekurang-kurangnya ' + QUIZ.passMark +
      '% untuk muat turun sijil penyelesaian anda.</p>' + actions +
      '<ul class="stat-strip">' +
      '<li><span class="stat-num">' + moduleCount + ' + 1</span> <span class="stat-label">modul</span></li>' +
      '<li><span class="stat-num">' + QUIZ.passMark + '%</span> <span class="stat-label">markah lulus</span></li>' +
      '<li><span class="stat-num stat-icon">' + icon('award') + '</span> <span class="stat-label">sijil percuma</span></li>' +
      '</ul></div>' +
      '<div class="hero-art"><div class="hero-mascot-wrap"><img class="hero-mascot" src="assets/img/mascot-wave-640.webp"' +
      ' srcset="assets/img/mascot-wave-320.webp 320w, assets/img/mascot-wave-640.webp 640w"' +
      ' sizes="(min-width: 900px) 360px, 220px" width="640" height="589" alt="Maskot harimau robot NADI"></div>' +
      partners() + '</div></div></section>' +
      '<section class="section steps-section" aria-labelledby="cara-heading"><div class="container">' +
      '<div class="section-head"><h2 id="cara-heading">Cara ia berfungsi</h2><span class="dots" aria-hidden="true"></span></div>' +
      '<ol class="steps">' + steps + '</ol></div></section>' +
      resumeCard +
      '<section class="section modules-section" aria-labelledby="kandungan-heading"><div class="container">' +
      '<div class="section-head"><h2 id="kandungan-heading">Kandungan Kursus</h2><span class="dots" aria-hidden="true"></span></div>' +
      contentSection() + '</div></section></main>' + siteFooter());
    var reset = document.getElementById('reset-btn');
    if (reset) reset.addEventListener('click', signOut);
    justSignedOut = false;
  }

  // ---- Pilih Cara Belajar (now direct to course, no track selection) ----
  function renderChoose() {
    if (!state.learner) return go('#/daftar');
    // New learner (no progress yet) → show intro video first, like pilih.php → video-intro.php
    var T = currentTrack();
    var passed = passedSet(T);
    var done = doneSet(passed);
    var hasProgress = Object.keys(done).length > 0 || Object.keys(passed).length > 0 || !!state.completion;
    if (!hasProgress && !state.introSeen) return go('#/video-intro');
    go('#/kursus');
  }

  // ---- Registration ----
  // Same choices and rules as content/registration.php and src/validation.php. The NADI centres come from
  // assets/js/nadi-centers.js (window.NADI_CENTERS = [[code, name, district, state], ...], made by
  // bin/update-nadi-centers.php), and assets/js/register.js (a copy of the portal's) runs Negeri -> Daerah -> Pusat NADI.
  var GENDERS = ['Lelaki', 'Perempuan'];
  var OCCUPATIONS = [
    'Pelajar / Penuntut',
    'Suri Rumah',
    'Usahawan / Peniaga',
    'Bekerja Sendiri / Pekerja Bebas (Freelance)',
    'Pekerja Gig (e-hailing, p-hailing, penghantaran)',
    'Petani / Penternak / Nelayan',
    'Kakitangan Kerajaan',
    'Kakitangan Swasta',
    'Pesara',
    'Tidak Bekerja / Mencari Pekerjaan'
  ];
  var REG_OTHER = 'lain-lain';
  var REG_OTHER_MAX = 150;
  var FULL_NAME_MAX = 150;
  var REG_FIELDS = ['full_name', 'age', 'gender', 'email', 'occupation', 'occupation_other', 'state', 'district', 'nadi', 'nadi_other'];
  // state -> district -> [[code, name], ...], states in the file's order.
  var NADI = (function () {
    var tree = {};
    var states = [];
    (window.NADI_CENTERS || []).forEach(function (r) {
      if (!tree[r[3]]) { tree[r[3]] = {}; states.push(r[3]); }
      if (!tree[r[3]][r[2]]) tree[r[3]][r[2]] = [];
      tree[r[3]][r[2]].push([r[0], r[1]]);
    });
    return { tree: tree, states: states };
  })();
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  // Navy brand panel beside the form (views/auth-brand.php). The draft cannot resume by e-mail,
  // so its second point says what it does instead.
  function authBrand() {
    return '<aside class="auth-brand">' + BLOBS + '<div class="auth-brand-inner">' +
      '<p class="auth-kicker">Kursus Dalam Talian NADI</p>' +
      '<p class="auth-brand-title">Belajar AI, langkah demi langkah</p><ul class="auth-points">' +
      '<li><span class="auth-point-icon">' + icon('gift') + '</span><span><strong>Percuma</strong> Semua modul, kuiz dan sijil.</span></li>' +
      '<li><span class="auth-point-icon">' + icon('mail') + '</span><span><strong>Tiada kata laluan</strong> Hanya isi maklumat asas anda.</span></li>' +
      '<li><span class="auth-point-icon">' + icon('award') + '</span><span><strong>Sijil digital</strong> Muat turun PDF selepas lulus kesemua kuiz.</span></li>' +
      '</ul><img class="auth-mascot" src="assets/img/mascot-wave-320.webp" alt="" width="320" height="294"></div></aside>';
  }
  // Same rules and messages as validate_registration() in src/validation.php.
  function validateRegistration(input) {
    var c = {};
    REG_FIELDS.forEach(function (f) { c[f] = String(input[f] || '').trim(); });
    c.full_name = normalizeName(c.full_name);
    c.occupation_other = normalizeName(c.occupation_other);
    c.nadi_other = normalizeName(c.nadi_other);
    var err = {};
    if (c.full_name === '') err.full_name = 'Sila masukkan nama penuh.';
    else if (c.full_name.length > FULL_NAME_MAX) err.full_name = 'Nama penuh tidak boleh melebihi ' + FULL_NAME_MAX + ' aksara.';
    else if (!/\p{L}/u.test(c.full_name)) err.full_name = 'Nama penuh mesti mengandungi huruf.';
    if (c.age === '') err.age = 'Sila masukkan umur.';
    else if (!/^[0-9]{1,3}$/.test(c.age) || +c.age < 5 || +c.age > 120) err.age = 'Umur mestilah nombor antara 5 hingga 120.';
    if (c.email === '') err.email = 'Sila masukkan alamat e-mel.';
    else if (c.email.length > 190 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) err.email = 'Alamat e-mel tidak sah.';
    if (GENDERS.indexOf(c.gender) === -1) err.gender = 'Sila pilih jantina.';
    c.occupation_text = '';
    if (c.occupation === REG_OTHER) {
      if (c.occupation_other === '') err.occupation_other = 'Sila nyatakan pekerjaan anda.';
      else if (c.occupation_other.length > 100) err.occupation_other = 'Pekerjaan tidak boleh melebihi 100 aksara.';
      else c.occupation_text = c.occupation_other;
    } else if (OCCUPATIONS.indexOf(c.occupation) !== -1) {
      c.occupation_text = c.occupation;
    } else {
      err.occupation = 'Sila pilih pekerjaan.';
    }
    c.nadi_code = '';
    c.nadi_name = '';
    var districts = own(NADI.tree, c.state) ? NADI.tree[c.state] : null;
    if (!districts) err.state = 'Sila pilih negeri.';
    else if (!own(districts, c.district)) err.district = 'Sila pilih daerah.';
    else if (c.nadi === REG_OTHER) {
      if (c.nadi_other === '') err.nadi_other = 'Sila tulis nama pusat NADI anda.';
      else if (c.nadi_other.length > REG_OTHER_MAX) err.nadi_other = 'Nama pusat NADI tidak boleh melebihi ' + REG_OTHER_MAX + ' aksara.';
      else c.nadi_name = c.nadi_other;
    } else {
      var hit = districts[c.district].filter(function (x) { return x[0] === c.nadi; })[0];
      if (hit) { c.nadi_code = hit[0]; c.nadi_name = hit[1]; }
      else err.nadi = 'Sila pilih pusat NADI, atau pilih Lain-lain jika tiada dalam senarai.';
    }
    return { clean: c, errors: err };
  }

  // Same markup as views/register.php.
  function renderRegister(old, errors, remember) {
    old = old || {};
    errors = errors || {};
    var hasErrors = Object.keys(errors).length > 0;
    function v(k) { return String(old[k] || ''); }
    function err(k) { return errors[k] ? '<p class="field-error" id="e-' + k + '">' + icon('alert') + e(errors[k]) + '</p>' : ''; }
    function aria(k, help) {
      var ids = [help, errors[k] ? 'e-' + k : ''].filter(Boolean);
      return (ids.length ? ' aria-describedby="' + ids.join(' ') + '"' : '') + (errors[k] ? ' aria-invalid="true"' : '');
    }
    function cls(k, extra) { return 'field' + (extra ? ' ' + extra : '') + (errors[k] ? ' has-error' : ''); }
    function opt(value, text, current) {
      return '<option value="' + e(value) + '"' + (value === current ? ' selected' : '') + '>' + e(text) + '</option>';
    }
    var districtGroups = NADI.states.map(function (s) {
      return '<optgroup label="' + e(s) + '" data-state="' + e(s) + '">' +
        Object.keys(NADI.tree[s]).map(function (d) { return opt(d, d, v('state') === s ? v('district') : null); }).join('') + '</optgroup>';
    }).join('');
    var centerGroups = NADI.states.map(function (s) {
      return Object.keys(NADI.tree[s]).map(function (d) {
        return '<optgroup label="' + e(d + ', ' + s) + '" data-state="' + e(s) + '" data-district="' + e(d) + '">' +
          NADI.tree[s][d].map(function (x) { return opt(x[0], x[1], v('nadi')); }).join('') + '</optgroup>';
      }).join('');
    }).join('');
    var fields =
      '<div class="form-grid">' +
      '<div class="' + cls('full_name') + '"><label for="f-full_name">Nama Penuh <span class="req">*</span></label>' +
      '<input id="f-full_name" name="full_name" type="text" value="' + e(v('full_name')) + '" required maxlength="' + FULL_NAME_MAX + '"' +
      ' autocomplete="name" autocapitalize="words"' + aria('full_name', 'h-full_name') + '>' +
      '<p class="muted small field-note" id="h-full_name">Tulis nama penuh seperti dalam kad pengenalan. Nama ini dicetak pada sijil dan boleh digunakan untuk Sambung Semula.</p>' +
      err('full_name') + '</div>' +
      '<div class="' + cls('age', 'field-age') + '"><label for="f-age">Umur <span class="req">*</span></label>' +
      '<input id="f-age" name="age" type="number" value="' + e(v('age')) + '" required min="5" max="120" step="1" inputmode="numeric"' + aria('age') + '>' +
      err('age') + '</div>' +
      '<fieldset class="' + cls('gender', 'field-radios') + '"' + aria('gender') + '><legend>Jantina <span class="req">*</span></legend>' +
      '<div class="radio-row">' + GENDERS.map(function (g, i) {
        return '<label class="radio-pill" for="f-gender-' + i + '"><input id="f-gender-' + i + '" type="radio" name="gender" value="' + e(g) + '" required' +
          (v('gender') === g ? ' checked' : '') + '><span>' + e(g) + '</span></label>';
      }).join('') + '</div>' + err('gender') + '</fieldset>' +
      '<div class="' + cls('email') + '"><label for="f-email">E-mel <span class="req">*</span></label>' +
      '<input id="f-email" name="email" type="email" value="' + e(v('email')) + '" required maxlength="190" autocomplete="email"' + aria('email') + '>' +
      err('email') + '</div>' +
      '<div class="' + cls('occupation') + '"><label for="f-occupation">Pekerjaan <span class="req">*</span></label>' +
      '<select id="f-occupation" name="occupation" required data-other="f-occupation_other-field"' + aria('occupation') + '>' +
      '<option value="">Pilih pekerjaan</option>' + OCCUPATIONS.map(function (o) { return opt(o, o, v('occupation')); }).join('') +
      opt(REG_OTHER, 'Lain-lain', v('occupation')) + '</select>' + err('occupation') + '</div>' +
      '<div class="' + cls('occupation_other', 'field-other') + '" id="f-occupation_other-field" data-other-field>' +
      '<label for="f-occupation_other">Nyatakan pekerjaan anda<span class="muted"> (jika Lain-lain)</span></label>' +
      '<input id="f-occupation_other" name="occupation_other" type="text" value="' + e(v('occupation_other')) + '" maxlength="100"' +
      (v('occupation') === REG_OTHER ? ' required' : '') + aria('occupation_other') + '>' + err('occupation_other') + '</div>' +
      '<div class="' + cls('state', 'field-half') + '"><label for="f-state">Negeri <span class="req">*</span></label>' +
      '<select id="f-state" name="state" required' + aria('state') + '><option value="">Pilih negeri</option>' +
      NADI.states.map(function (s) { return opt(s, s, v('state')); }).join('') + '</select>' + err('state') + '</div>' +
      '<div class="' + cls('district', 'field-half') + '"><label for="f-district">Daerah <span class="req">*</span></label>' +
      '<select id="f-district" name="district" required' + aria('district') + '><option value="">Pilih daerah</option>' +
      districtGroups + '</select>' + err('district') + '</div>' +
      '<div class="' + cls('nadi') + '"><label for="f-nadi">Pusat NADI <span class="req">*</span></label>' +
      '<select id="f-nadi" name="nadi" required data-other="f-nadi_other-field"' + aria('nadi', 'h-nadi') + '><option value="">Pilih pusat NADI</option>' +
      centerGroups + opt(REG_OTHER, 'Lain-lain (tiada dalam senarai)', v('nadi')) + '</select>' +
      '<p class="muted small field-note" id="h-nadi">Pusat NADI tempat anda menyertai kursus ini. Pilih negeri dan daerah dahulu.</p>' +
      err('nadi') + '</div>' +
      '<div class="' + cls('nadi_other', 'field-other') + '" id="f-nadi_other-field" data-other-field>' +
      '<label for="f-nadi_other">Nama pusat NADI anda<span class="muted"> (jika Lain-lain)</span></label>' +
      '<input id="f-nadi_other" name="nadi_other" type="text" value="' + e(v('nadi_other')) + '" maxlength="' + REG_OTHER_MAX + '"' +
      ' placeholder="Contoh: NADI Kampung Baru"' + (v('nadi') === REG_OTHER ? ' required' : '') + aria('nadi_other') + '>' + err('nadi_other') + '</div>' +
      '</div>';
    setPage('Pendaftaran', siteHeader() +
      '<main class="auth-shell"><div class="auth-grid">' + authBrand() +
      '<div class="card auth-card">' +
      '<h1>Pendaftaran Peserta</h1>' +
      '<p class="muted">Isi maklumat di bawah untuk mula belajar. Nama anda akan dicetak pada sijil seperti yang ditulis di sini.</p>' +
      '<div class="alert alert-info" id="resume-draft-note">' + RESUME_DRAFT_NOTE + '</div>' +
      (hasErrors ? '<div class="alert alert-error" role="alert">Sila betulkan ralat di bawah.</div>' : '') +
      '<form class="form" id="register-form" novalidate>' + fields +
      '<div class="field field-check"><label for="f-remember">' +
      '<input id="f-remember" name="remember" type="checkbox" value="1"' + (remember ? ' checked' : '') + '> ' +
      'Ingat saya pada peranti ini selama 30 hari</label>' +
      '<p class="muted small field-help">' + icon('shield') + 'Tandakan hanya jika ini telefon atau komputer anda sendiri. ' +
      'Di komputer awam atau dikongsi (contohnya di pusat komuniti atau kafe), biarkan kosong: ' +
      'tekan "Selesai / Keluar" sebelum meninggalkan komputer. Menutup pelayar sahaja tidak ' +
      'semestinya mengeluarkan anda. Anda juga akan dikeluarkan selepas 30 minit tanpa aktiviti.</p></div>' +
      '<button type="submit" class="btn btn-primary btn-lg btn-block">Hantar &amp; Mula Kursus ' + icon('arrow') + '</button>' +
      '</form></div></div></main>' + siteFooter());
    var form = document.getElementById('register-form');
    if (window.nadiRegisterForm) window.nadiRegisterForm(form);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var input = {};
      REG_FIELDS.forEach(function (f) { var el = form.elements[f]; input[f] = el ? el.value : ''; });
      var remember = form.elements.remember.checked;
      var res = validateRegistration(input);
      if (Object.keys(res.errors).length > 0) {
        renderRegister(res.clean, res.errors, remember);
        var firstBad = app.querySelector('.has-error input, .has-error select');
        if (firstBad) firstBad.focus();
        return;
      }
      var c = res.clean;
      resetState();
      state.learner = { full_name: c.full_name, age: parseInt(c.age, 10), gender: c.gender, email: c.email,
        occupation: c.occupation_text, state: c.state, district: c.district, nadi_code: c.nadi_code, nadi_name: c.nadi_name };
      state.remember = remember;
      state.rememberUntil = remember ? Date.now() + REMEMBER_MS : 0;
      save();
      go('#/pilih');
    });
  }

  // ---- Course viewer ----
  function renderCourse(params) {
    var lesson = params.lesson ? lessonByKey(params.lesson) : null;
    if (params.lesson && !lesson) {
      // Styled like views/error.php (the portal answers 404 here).
      setPage('Ralat', siteHeader() + '<main class="container narrow page-pad"><div class="card error-card">' +
        '<div class="error-art" aria-hidden="true"><img class="error-blob" src="assets/img/blob-amber.svg" alt="" width="425" height="309">' +
        '<span class="error-code">404</span>' +
        '<img class="error-mascot" src="assets/img/mascot-wave-320.webp" alt="" width="320" height="294"></div>' +
        '<h1>Ralat</h1><p>Pelajaran tidak dijumpai.</p>' +
        '<p><a class="btn btn-primary btn-lg" href="#/kursus">' + icon('back') + 'Kembali ke kursus</a></p></div></main>' + siteFooter());
      return;
    }
    // The track: the one that owns ?lesson=, else ?track=, else the one last opened (public/course.php).
    var T = lesson ? trackOf(lesson) : (trackByKey(params.track) || currentTrack());
    if (state.track !== T.key) {
      state.track = T.key;
      save();
    }
    var passed = passedSet(T);
    var done = doneSet(passed);
    if (!lesson) {
      for (var i = 0; i < T.lessons.length && !lesson; i++) if (!done[T.lessons[i].key]) lesson = T.lessons[i];
      if (!lesson) lesson = T.lessons[0];
    }
    var slideCount = lesson.type === 'presentation' ? lesson.slides.length : 0;
    var slide = 1;
    if (slideCount > 0) {
      var req = parseInt(params.slide, 10);
      slide = Math.max(1, Math.min(slideCount, isNaN(req) ? 1 : req));
    }
    var percent = percentDone(T, done);

    var trackSwitch = '';

    var sidebar = T.sections.map(function (s) {
      var sLessons = sectionLessons(T, s.key);
      var sDone = sLessons.filter(function (l) { return done[l.key]; }).length;
      var sLocked = sLessons.length > 0 && lockReason(T, sLessons[0], done, passed) !== null;
      var sComplete = sLessons.length > 0 && sDone === sLessons.length;
      var bonusBadge = s.bonus ? ' <span class="bonus-badge bonus-badge-sm">Bonus</span>' : '';
      var rows = sLessons.map(function (l) {
        var isDone = !!done[l.key];
        var isCurrent = l.key === lesson.key;
        var isLocked = lockReason(T, l, done, passed) !== null;
        var isPassed = l.type === 'quiz' && !!passed[l.key];
        return '<li class="lesson-row' + (isCurrent ? ' is-current' : '') + (isDone ? ' is-done' : '') + (isLocked ? ' is-locked' : '') +
          '" data-title="' + e(l.title) + '">' +
          '<a href="' + courseHref(l.key) + '"' + (isCurrent ? ' aria-current="page"' : '') + '>' +
          '<span class="lesson-tick" aria-hidden="true">' + (isDone ? icon('check') : (isLocked ? icon('lock') : '')) + '</span>' +
          '<span class="lesson-meta"><span class="lesson-title">' + e(l.title) + '</span>' +
          '<span class="lesson-tags"><span class="lesson-label">' + icon(lessonIcon(l)) + e(lessonLabel(l)) + '</span>' +
          (l.type === 'quiz' ? '<span class="lesson-status' + (isPassed ? ' is-pass' : '') + '">' + (isPassed ? 'LULUS' : 'BELUM LULUS') + '</span>' : '') +
          '</span></span>' +
          (isDone ? '<span class="sr-only">(selesai)</span>' : '') +
          (isLocked ? '<span class="sr-only">(dikunci)</span>' : '') + '</a></li>';
      }).join('');
      return '<details class="sidebar-section' + (sComplete ? ' is-complete' : '') + (sLocked ? ' is-section-locked' : '') +
        '" data-section="' + e(s.key) + '"' + (s.key === lesson.sectionKey ? ' open' : '') + '>' +
        '<summary><span class="section-title">' + e(s.title) +
        (sLocked ? '<span class="section-lock" aria-hidden="true">' + icon('lock') + '</span><span class="sr-only">(dikunci)</span>' : '') +
        bonusBadge + '</span>' +
        '<span class="section-count">' + sDone + '/' + s.lessons.length + '</span>' +
        '<span class="section-chevron" aria-hidden="true"></span></summary>' +
        '<ul class="lesson-list">' + rows + '</ul></details>';
    }).join('');

    var lock = lockReason(T, lesson, done, passed);
    var main = lock ? lockHtml(lesson, lock)
      : (lesson.type === 'presentation' ? presentationHtml(lesson, slide, slideCount)
        : (lesson.type === 'video' ? videoHtml(lesson, !!done[lesson.key]) : quizHtml(T, lesson, params, passed)));

    document.body.className = 'course-page';
    setPage(lesson.title,
      '<header class="topbar"><div class="topbar-left">' +
      '<button type="button" class="sidebar-toggle" id="sidebar-toggle" aria-controls="course-sidebar" aria-expanded="false">' +
      icon('list') + '<span class="sidebar-toggle-text">Kandungan</span><span class="sidebar-toggle-pct">' + percent + '%</span></button>' +
      '<a class="topbar-home" href="#/">' + icon('home', 'topbar-home-icon') + '<span class="topbar-home-text">&larr; Pergi ke Laman Utama</span></a></div>' +
      '<a class="topbar-logo" href="#/"><img src="assets/img/logo.svg" alt="NADI" width="96" height="32"></a>' +
      '<div class="topbar-right"><span class="avatar avatar-sm" aria-hidden="true">' + e(initials()) + '</span>' +
      '<span class="topbar-user">' + e(fullName()) + '</span>' +
      '<button type="button" class="btn btn-outline btn-sm" id="topbar-signout-btn">Selesai / Keluar</button></div></header>' +
      '<div class="course-layout"><aside class="sidebar" id="course-sidebar" aria-label="Kandungan kursus">' +
      '<h2 class="sidebar-title">' + e(COURSE.title) + '</h2>' +
      '<div class="progress' + (percent >= 100 ? ' is-complete' : '') + '"><div class="progress-text">' + percent + '% selesai</div>' +
      '<div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '">' +
      '<span style="width: ' + percent + '%"></span></div></div>' +
      '<div class="search-field">' + icon('search', 'search-icon') +
      '<input type="search" id="lesson-search" class="sidebar-search" placeholder="Cari mengikut tajuk pelajaran" aria-label="Cari mengikut tajuk pelajaran"></div>' +
      '<nav class="sidebar-sections">' + sidebar + '</nav></aside>' +
      '<button type="button" class="sidebar-backdrop" aria-label="Tutup kandungan kursus" tabindex="-1"></button>' +
      '<main class="content">' + main + '</main></div>');

    document.getElementById('topbar-signout-btn').addEventListener('click', signOut);
    bindSearch();
    bindDrawer();
    if (lock) return;
    if (lesson.type === 'presentation') bindViewer(lesson, slide, slideCount);
    else if (lesson.type === 'video') bindVideo(lesson, !!done[lesson.key]);
    else bindQuiz(T, lesson);
  }

  // A locked lesson (the portal answers 403 with this card).
  // Lesson title with its section title as eyebrow (views/course.php .lesson-heading).
  function lessonHeading(lesson) {
    var T = trackOf(lesson);
    return '<div class="lesson-heading"><p class="lesson-eyebrow">' + e(T.sections[sectionIndex(T, lesson.sectionKey)].title) + '</p>' +
      '<h1>' + e(lesson.title) + '</h1></div>';
  }
  function lessonLabelHtml(lesson) {
    return '<span class="lesson-label">' + icon(lessonIcon(lesson)) + e(lessonLabel(lesson)) + '</span>';
  }

  function lockHtml(lesson, lock) {
    return '<div class="lesson-header">' + lessonHeading(lesson) + lessonLabelHtml(lesson) + '</div>' +
      '<div class="card quiz-gate lock-card" id="lock-card">' +
      '<div class="lock-art" aria-hidden="true"><img class="lock-blob" src="assets/img/blob-amber.svg" alt="" width="425" height="309">' +
      '<span class="lock-icon">' + icon('lock') + '</span>' +
      '<img class="lock-mascot" src="assets/img/mascot-wave-320.webp" alt="" width="320" height="294"></div>' +
      '<div class="lock-body"><h2 class="lock-title">Belum dibuka</h2>' +
      '<p class="alert alert-warning">' + e(lock.message) + '</p><ul class="lock-links">' +
      lock.links.map(function (m) {
        return '<li><a class="lock-link" href="' + courseHref(m.key) + '"><span>' + e(m.title) + '</span>' + icon('arrow') + '</a></li>';
      }).join('') +
      '</ul></div></div>';
  }

  function presentationHtml(lesson, slide, slideCount) {
    var slides = lesson.slides.map(function (s, i) {
      var n = i + 1;
      return '<article class="slide" data-slide="' + n + '"' + (n === slide ? '' : ' hidden') + '>' +
        (s.image
          ? '<img src="' + e(s.image) + '" alt="' + e(s.title) + '"' + (n === slide ? '' : ' loading="lazy"') + '>'
          : '<h2>' + e(s.title) + '</h2><p>' + e(s.body) + '</p>') +
        '</article>';
    }).join('');
    return '<div class="lesson-header">' + lessonHeading(lesson) +
      '<button type="button" class="btn btn-outline btn-fullscreen" id="fullscreen-btn">' + icon('expand') + 'Skrin Penuh</button></div>' +
      '<div class="viewer" id="viewer" style="--slide-progress: ' + (Math.round(slide * 10000 / slideCount) / 100) + '%">' +
      '<div class="slide-progress" aria-hidden="true"><span></span></div>' +
      '<div class="slides">' + slides + '</div>' +
      '<div class="viewer-bar"><div class="viewer-nav">' +
      '<a class="btn btn-nav" id="prev-btn">' + icon('prev') + 'SEBELUM</a>' +
      '<span class="slide-counter" id="slide-counter">' + slide + '/' + slideCount + '</span>' +
      '<a class="btn btn-nav" id="next-btn">SETERUSNYA' + icon('next') + '</a></div>' +
      '<form class="complete-form" id="complete-form">' +
      '<button type="submit" class="btn btn-primary" id="complete-btn">LENGKAP &amp; TERUSKAN</button>' +
      '<span class="complete-hint">Sampai ke slaid terakhir untuk teruskan</span></form>' +
      '</div></div>';
  }

  function bindViewer(lesson, startSlide, count) {
    var viewer = document.getElementById('viewer');
    var slides = viewer.querySelectorAll('[data-slide]');
    var prevBtn = document.getElementById('prev-btn');
    var nextBtn = document.getElementById('next-btn');
    var counter = document.getElementById('slide-counter');
    var completeBtn = document.getElementById('complete-btn');
    var current = startSlide;
    function setLink(el, enabled, n) {
      if (enabled) {
        el.classList.remove('is-disabled');
        el.removeAttribute('aria-disabled');
        el.setAttribute('href', courseHref(lesson.key, n));
      } else {
        el.classList.add('is-disabled');
        el.setAttribute('aria-disabled', 'true');
        el.removeAttribute('href');
      }
    }
    function show(n) {
      if (n < 1 || n > count) return;
      current = n;
      for (var i = 0; i < slides.length; i++) slides[i].hidden = parseInt(slides[i].getAttribute('data-slide'), 10) !== n;
      counter.textContent = n + '/' + count;
      setLink(prevBtn, n > 1, n - 1);
      setLink(nextBtn, n < count, n + 1);
      completeBtn.disabled = n !== count;
      viewer.style.setProperty('--slide-progress', (n * 100 / count) + '%');
      if (window.history && window.history.replaceState) window.history.replaceState(null, '', courseHref(lesson.key, n));
    }
    prevBtn.addEventListener('click', function (ev) { ev.preventDefault(); show(current - 1); });
    nextBtn.addEventListener('click', function (ev) { ev.preventDefault(); show(current + 1); });
    document.getElementById('complete-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (current !== count) return;
      if (currentLock(lesson)) return go(courseHref(lesson.key));
      state.done[lesson.key] = true;
      save();
      var next = nextLesson(lesson.key);
      go(courseHref(next ? next.key : lesson.key));
    });
    document.getElementById('fullscreen-btn').addEventListener('click', function () {
      var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else if (viewer.requestFullscreen) viewer.requestFullscreen();
      else if (viewer.webkitRequestFullscreen) viewer.webkitRequestFullscreen();
    });
    viewerCtl = { prev: function () { show(current - 1); }, next: function () { show(current + 1); } };
    show(startSlide);
  }

  // ---- Video lesson (Self-Learning), same markup as views/course.php ----
  // Seconds of playback (any part of the video) before "LENGKAP & TERUSKAN"; 0 = watch to the end.
  // VIDEO_MIN_WATCH_SECONDS in src/helpers.php.
  var VIDEO_MIN_WATCH_SECONDS = 10;
  function videoRule(duration) {
    var need = VIDEO_MIN_WATCH_SECONDS > 0 ? Math.min(VIDEO_MIN_WATCH_SECONDS, duration) : 0;
    return need
      ? { start: 'Ditonton 0 / ' + need + ' saat', hint: 'Tonton video sekurang-kurangnya ' + need + ' saat untuk teruskan',
          note: 'Tonton mana-mana bahagian video sekurang-kurangnya ' + need + ' saat untuk ke kuiz. Anda boleh melangkau dan menukar kelajuan sehingga 2x.' }
      : { start: 'Ditonton 0:00 / ' + formatDuration(duration), hint: 'Tonton video sampai habis untuk teruskan',
          note: 'Video tidak boleh dilangkau ke hadapan pada tontonan pertama. Anda boleh menukar kelajuan sehingga 2x melalui tetapan video.' };
  }
  function videoHtml(lesson, videoDone) {
    var rule = videoRule(lesson.duration);
    return '<div class="lesson-header">' + lessonHeading(lesson) + lessonLabelHtml(lesson) + '</div>' +
      '<div class="video-lesson" id="video-lesson" data-youtube="' + e(lesson.youtube) + '" data-duration="' + lesson.duration + '"' +
      ' data-done="' + (videoDone ? '1' : '0') + '">' +
      '<div class="video-frame"><div class="video-player" id="video-player"></div>' +
      '<button type="button" class="video-facade" id="video-play">' +
      '<img class="video-facade-blob" src="assets/img/blob-orange.svg" alt="" width="487" height="354">' +
      '<img class="video-facade-mascot" src="assets/img/mascot-wave-320.webp" alt="" width="320" height="294">' +
      '<span class="video-facade-title">' + e(lesson.title) + '</span>' +
      '<span class="video-facade-play" aria-hidden="true">' + icon('play') + '</span>' +
      '<span class="video-facade-cta">Main video</span>' +
      '<span class="video-facade-time">' + formatDuration(lesson.duration) + '</span></button></div>' +
      '<div class="video-bar"><div class="video-watch"><p class="video-watch-text" id="video-watch-text" aria-live="polite">' +
      (videoDone ? 'Video ini telah ditonton.' : rule.start) + '</p>' +
      '<div class="progress-bar" aria-hidden="true"><span id="video-watch-bar" style="width: ' + (videoDone ? 100 : 0) + '%"></span></div></div>' +
      '<form class="complete-form" id="complete-form">' +
      '<button type="submit" class="btn btn-primary" id="complete-btn"' + (videoDone ? '' : ' disabled') + '>LENGKAP &amp; TERUSKAN</button>' +
      '<span class="complete-hint">' + e(rule.hint) + '</span></form></div></div>' +
      '<p class="muted small video-note">' + icon('info') + e(rule.note) + '</p>';
  }

  function bindVideo(lesson, videoDone) {
    var root = document.getElementById('video-lesson');
    var watched = videoDone;
    activeVideo = videoLesson({
      root: root,
      youtube: lesson.youtube,
      duration: lesson.duration,
      minWatch: VIDEO_MIN_WATCH_SECONDS,
      done: videoDone,
      // The furthest point watched is kept in the draft state, so "Selesai / Keluar" forgets it.
      progress: {
        get: function () { return (state.videoPos && state.videoPos[lesson.key]) || 0; },
        set: function (v) { if (state.learner) { state.videoPos[lesson.key] = v; save(); } },
        clear: function () { if (state.learner) { delete state.videoPos[lesson.key]; save(); } }
      },
      onActivity: touch,
      onWatched: function () { watched = true; }
    });
    document.getElementById('complete-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!watched) return;
      if (currentLock(lesson)) return go(courseHref(lesson.key));
      state.done[lesson.key] = true;
      save();
      var next = nextLesson(lesson.key);
      go(courseHref(next ? next.key : lesson.key));
    });
  }

  // Video player: a copy of videoLesson() in public/assets/js/course.js (keep both in sync). The draft has no
  // server, so here the player alone decides when the video was watched to the end.
  function videoLesson(o) {
    var MAX_SPEED = 2;
    var SKIP_TOLERANCE = 2.5; // seconds ahead of the furthest point that still count as normal playback
    var root = o.root;
    var facade = root.querySelector('#video-play');
    var host = root.querySelector('#video-player');
    var text = root.querySelector('#video-watch-text');
    var bar = root.querySelector('#video-watch-bar');
    var completeBtn = root.querySelector('#complete-btn');
    var done = !!o.done;
    var duration = o.duration;
    // o.minWatch > 0: any minWatch seconds of playback are enough and skipping is allowed. 0: watch to the end.
    var minWatch = o.minWatch > 0 ? Math.min(o.minWatch, duration > 0 ? duration : o.minWatch) : 0;
    // Watch to the end: the furthest point watched. minWatch: the seconds actually played.
    var maxWatched = done ? 0 : o.progress.get();
    var lastT = null;
    var lastTickAt = 0;
    var player = null;
    var timer = null;
    var lastSaved = 0;
    var noteUntil = 0;

    function fmt(sec) {
      sec = Math.max(0, Math.floor(sec));
      var h = Math.floor(sec / 3600);
      var m = Math.floor((sec % 3600) / 60);
      var s = sec % 60;
      return (h > 0 ? h + ':' + (m < 10 ? '0' : '') + m : String(m)) + ':' + (s < 10 ? '0' : '') + s;
    }
    function setText(msg) { if (text) text.textContent = msg; }
    function showProgress() {
      if (done) return;
      var goal = minWatch || duration;
      if (bar) bar.style.width = (goal > 0 ? Math.min(100, maxWatched * 100 / goal) : 0) + '%';
      if (Date.now() >= noteUntil) {
        setText(minWatch ? 'Ditonton ' + Math.floor(maxWatched) + ' / ' + minWatch + ' saat'
          : 'Ditonton ' + fmt(maxWatched) + ' / ' + fmt(duration));
      }
    }
    function note(msg) {
      noteUntil = Date.now() + 4000;
      setText(msg);
    }
    function save(force) {
      if (done || (!force && Date.now() - lastSaved < 5000)) return;
      lastSaved = Date.now();
      o.progress.set(Math.floor(maxWatched));
    }
    function finish() {
      done = true;
      if (!minWatch) stopTimer(); // with minWatch the video may play on (and keep the session alive)
      o.progress.clear();
      if (bar) bar.style.width = '100%';
      setText(minWatch ? 'Anda boleh teruskan. Tekan LENGKAP & TERUSKAN untuk ke kuiz.'
        : 'Video selesai ditonton. Tekan LENGKAP & TERUSKAN untuk ke kuiz.');
      if (completeBtn) completeBtn.disabled = false;
      root.classList.add('is-watched');
      if (o.onWatched) o.onWatched();
    }
    function tick() {
      if (!player || typeof player.getCurrentTime !== 'function') return;
      var d = player.getDuration ? player.getDuration() : 0;
      if (d > 0) duration = d;
      var t = player.getCurrentTime();
      if (minWatch) {
        // Count normal playback only: a jump (seek) is more than the elapsed time allows at MAX_SPEED.
        var now = Date.now();
        if (lastT !== null && t > lastT && t - lastT <= (now - lastTickAt) / 1000 * MAX_SPEED + 0.5) maxWatched += t - lastT;
        lastT = t;
        lastTickAt = now;
        if (!done && maxWatched >= minWatch) finish();
      } else if (!done && t > maxWatched + SKIP_TOLERANCE) {
        player.seekTo(maxWatched, true);
        note('Video tidak boleh dilangkau ke hadapan. Sila tonton sampai habis.');
      } else if (t > maxWatched) {
        maxWatched = t;
      }
      showProgress();
      save(false);
      if (o.onActivity) o.onActivity();
    }
    function startTimer() { if (!timer) timer = setInterval(tick, 500); }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

    function onState(ev) {
      var YTS = window.YT && window.YT.PlayerState ? window.YT.PlayerState : { ENDED: 0, PLAYING: 1 };
      if (ev.data === YTS.PLAYING) {
        lastT = null;
        startTimer();
      } else if (ev.data === YTS.ENDED) {
        tick();
        if (minWatch) {
          lastT = null;
          if (!done) note('Tonton sekurang-kurangnya ' + minWatch + ' saat video ini untuk teruskan.');
        } else if (done || maxWatched >= duration - 3) {
          finish();
        } else {
          stopTimer();
          player.seekTo(maxWatched, true);
          note('Video tidak boleh dilangkau ke hadapan. Sila tonton sampai habis.');
        }
      } else {
        tick();
        stopTimer();
        save(true);
      }
    }
    function onRate(ev) {
      if (ev.data > MAX_SPEED && player.setPlaybackRate) {
        player.setPlaybackRate(MAX_SPEED);
        note('Kelajuan maksimum ialah ' + MAX_SPEED + 'x.');
      }
    }
    function fail() {
      root.classList.remove('is-loading');
      facade.disabled = false;
      note('Video tidak dapat dimuatkan. Semak sambungan internet anda dan cuba lagi.');
    }

    facade.addEventListener('click', function () {
      if (player) return;
      root.classList.add('is-loading');
      facade.disabled = true;
      loadYouTubeApi().then(function (YT) {
        player = new YT.Player(host, {
          host: 'https://www.youtube-nocookie.com',
          videoId: o.youtube,
          width: '100%',
          height: '100%',
          playerVars: { autoplay: 1, rel: 0, playsinline: 1, modestbranding: 1, start: done || minWatch ? 0 : Math.floor(maxWatched) },
          events: {
            onReady: function () {
              root.classList.remove('is-loading');
              root.classList.add('is-playing');
              facade.hidden = true;
              if (player.playVideo) player.playVideo();
            },
            onStateChange: onState,
            onPlaybackRateChange: onRate,
            onError: function () { note('Video tidak dapat dimainkan. Sila cuba lagi sebentar lagi.'); }
          }
        });
      }).catch(fail);
    });
    showProgress();
    return {
      destroy: function () {
        save(true);
        stopTimer();
        if (player && player.destroy) player.destroy();
        player = null;
      }
    };
  }

  // Loads the YouTube IFrame API once (only after the first click on a video).
  var youTubeApi = null;
  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (youTubeApi) return youTubeApi;
    youTubeApi = new Promise(function (resolve, reject) {
      var prev = window.onYouTubeIframeAPIReady;
      var timeout = setTimeout(function () { youTubeApi = null; reject(new Error('timeout')); }, 15000);
      window.onYouTubeIframeAPIReady = function () {
        clearTimeout(timeout);
        if (typeof prev === 'function') prev();
        resolve(window.YT);
      };
      var s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.onerror = function () { clearTimeout(timeout); youTubeApi = null; reject(new Error('load')); };
      document.head.appendChild(s);
    });
    return youTubeApi;
  }

  document.addEventListener('keydown', function (ev) {
    if (!viewerCtl) return;
    var tag = (ev.target && ev.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (ev.key === 'ArrowLeft') viewerCtl.prev();
    else if (ev.key === 'ArrowRight') viewerCtl.next();
  });

  function bindSearch() {
    var search = document.getElementById('lesson-search');
    var sections = document.querySelectorAll('.sidebar-section');
    var initialOpen = [];
    for (var s = 0; s < sections.length; s++) initialOpen.push(sections[s].open);
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      for (var i = 0; i < sections.length; i++) {
        var sec = sections[i];
        var rows = sec.querySelectorAll('.lesson-row');
        var titleEl = sec.querySelector('.section-title');
        var sectionMatch = q !== '' && titleEl && titleEl.textContent.toLowerCase().indexOf(q) !== -1;
        var any = false;
        for (var j = 0; j < rows.length; j++) {
          var title = (rows[j].getAttribute('data-title') || '').toLowerCase();
          var match = q === '' || sectionMatch || title.indexOf(q) !== -1;
          rows[j].hidden = !match;
          if (match) any = true;
        }
        sec.hidden = !any;
        sec.open = q === '' ? initialOpen[i] : any;
      }
    });
  }

  // Below 960px the sidebar is an off-canvas drawer (CSS, only under html.js). Same behaviour as the
  // Drawer block in public/assets/js/course.js. render() resets body.className, so a route change closes it.
  var closeDrawer = null; // set while a course page with a drawer is shown (Escape closes it)
  function bindDrawer() {
    var toggle = document.getElementById('sidebar-toggle');
    var drawer = document.getElementById('course-sidebar');
    closeDrawer = null;
    if (!toggle || !drawer) return;
    var backdrop = document.querySelector('.sidebar-backdrop');
    var search = document.getElementById('lesson-search');
    function isOpen() { return document.body.classList.contains('sidebar-open'); }
    function setDrawer(open) {
      if (open === isOpen()) return;
      document.body.classList.toggle('sidebar-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        if (search) search.focus();
      } else {
        toggle.focus();
      }
    }
    toggle.addEventListener('click', function () { setDrawer(!isOpen()); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
    drawer.addEventListener('click', function (ev) {
      var link = ev.target && ev.target.closest ? ev.target.closest('.lesson-row a') : null;
      if (link && isOpen()) {
        document.body.classList.remove('sidebar-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    closeDrawer = function () { if (isOpen()) setDrawer(false); };
  }
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && closeDrawer && document.getElementById('course-sidebar')) closeDrawer();
  });

  // ---- Module quizzes ----
  function formatPercent(p) { return String(Math.round(p * 100) / 100); }

  function quizHtml(T, lesson, params, passed) {
    var quiz = quizOf(lesson);
    var html = '<div class="lesson-header">' + lessonHeading(lesson) + lessonLabelHtml(lesson) + '</div>';
    var mine = state.attempts.filter(function (a) { return a.quiz === lesson.key; });
    if (state.completion) {
      html += '<div class="alert alert-success">Kursus ini telah selesai. <a href="#/sijil">Lihat sijil anda</a>.</div>';
    }
    var attempt = null;
    if (params.attempt) {
      var id = parseInt(params.attempt, 10);
      attempt = mine.filter(function (a) { return a.id === id; })[0] || null;
    }
    if (attempt) {
      var allPassedNow = allQuizzesPassed(T, passed);
      var isFinal = attempt.passed && !state.completion && allPassedNow;
      var pct = formatPercent(attempt.percent);
      html += '<div class="card quiz-result ' + (attempt.passed ? 'is-pass' : 'is-fail') + (isFinal ? ' is-final' : '') + '">' +
        (attempt.passed ? CONFETTI : '') +
        '<div class="result-hero"><div class="score-ring" style="--score: ' + pct + '" aria-hidden="true"><span>' + Math.round(attempt.percent) + '%</span></div>' +
        (attempt.passed
          ? '<img class="result-mascot" src="assets/img/mascot-cheer.webp" alt="" width="315" height="288">'
          : '<img class="result-mascot" src="assets/img/mascot-wave-320.webp" alt="" width="320" height="294">') + '</div>' +
        '<p class="quiz-score">Markah anda: ' + attempt.correct + '/' + attempt.total + ' (' + pct + '%)</p>' +
        '<p class="quiz-status">' + (attempt.passed ? 'LULUS' : 'GAGAL') + '</p>';
      if (!attempt.passed) {
        html += '<p>Markah lulus ialah ' + QUIZ.passMark + '%. Anda boleh mencuba lagi tanpa had.</p>' +
          '<a class="btn btn-primary btn-lg" href="' + courseHref(lesson.key) + '">' + icon('refresh') + 'Cuba Lagi</a>';
      } else if (state.completion) {
        html += '<a class="btn btn-primary btn-lg" href="#/sijil">' + icon('award') + 'Lihat Sijil</a>';
      } else if (allPassedNow) {
        html += '<p>Tahniah! Tekan butang di bawah untuk menghantar penyelesaian kursus dan mendapatkan sijil anda.</p>' +
          '<form id="finish-form"><button type="submit" class="btn btn-primary btn-lg btn-block">LENGKAP &amp; TERUSKAN</button></form>';
      } else {
        var next = nextLesson(lesson.key);
        html += '<p>Tahniah! Anda lulus kuiz ini.</p>' +
          (next ? '<a class="btn btn-primary btn-lg" id="next-lesson-btn" href="' + courseHref(next.key) + '">Teruskan ke ' + e(next.title) + '</a>' : '');
      }
      return html + '</div>' + reviewHtml(T, lesson, quiz, attempt);
    }
    var qs = quiz.questions.map(function (q, qi) {
      var opts = Object.keys(q.options).map(function (k) {
        return '<label class="quiz-option"><input type="radio" name="' + e(q.id) + '" value="' + e(k) + '" required>' +
          '<span>' + e(q.options[k]) + '</span></label>';
      }).join('');
      return '<fieldset class="quiz-question"><legend><span class="q-num">' + (qi + 1) + '<span class="q-dot">.</span></span> ' + e(q.text) + '</legend>' +
        '<div class="quiz-options">' + opts + '</div></fieldset>';
    }).join('');
    return html + '<form class="card quiz-form" id="quiz-form" data-quiz="' + e(lesson.key) + '">' +
      '<p class="quiz-meta">Markah lulus: ' + QUIZ.passMark + '% &middot; Percubaan ke-' + (mine.length + 1) + '</p>' +
      qs + '<button type="submit" class="btn btn-primary btn-lg quiz-submit">Hantar Jawapan ' + icon('arrow') + '</button></form>';
  }

  // "Semakan Jawapan" under the result, same rules as views/course.php: wrong questions are explained after every
  // attempt; the correct option and every explanation are shown only after a pass. Attempts saved by an older draft
  // have no answers and get no review.
  function reviewHtml(T, lesson, quiz, attempt) {
    if (!attempt.answers) return '';
    var passed = attempt.passed;
    var right = 0;
    var items = quiz.questions.map(function (q, i) {
      var given = Object.prototype.hasOwnProperty.call(q.options, attempt.answers[q.id]) ? attempt.answers[q.id] : null;
      var ok = given !== null && given === q.answer;
      if (ok) right++;
      return '<li class="review-item ' + (ok ? 'is-right' : 'is-wrong') + '">' +
        '<span class="review-mark" aria-hidden="true">' + icon(ok ? 'check' : 'close') + '</span><div class="review-body">' +
        '<p class="review-q"><span class="review-num">' + (i + 1) + '.</span> ' + e(q.text) +
        ' <span class="sr-only">' + (ok ? '(betul)' : '(salah)') + '</span></p>' +
        '<p class="review-given"><strong>Jawapan anda:</strong> ' + (given !== null ? e(q.options[given]) : '<em>Tidak dijawab</em>') + '</p>' +
        (!ok && passed ? '<p class="review-answer"><strong>Jawapan betul:</strong> ' + e(q.options[q.answer]) + '</p>' : '') +
        (q.explanation && (!ok || passed) ? '<p class="review-explain">' + icon('info') + '<span>' + e(q.explanation) + '</span></p>' : '') +
        '</div></li>';
    }).join('');
    var study = sectionLessons(T, lesson.sectionKey).filter(function (l) { return l.type !== 'quiz'; });
    return '<section class="card quiz-review" id="quiz-review" aria-labelledby="review-heading">' +
      '<h2 class="quiz-review-title" id="review-heading">Semakan Jawapan</h2>' +
      '<p class="muted">Betul ' + right + ' daripada ' + quiz.questions.length + '. ' +
      (passed ? 'Berikut jawapan anda bersama penjelasan bagi setiap soalan.'
        : 'Baca penjelasan bagi soalan yang salah dan ulang kaji pelajaran, kemudian cuba lagi. Jawapan betul dipaparkan selepas anda lulus.') + '</p>' +
      (!passed && study.length ? '<p class="review-study">' + icon('book') + 'Ulang kaji: ' +
        study.map(function (l) { return '<a href="' + courseHref(l.key) + '">' + e(l.title) + '</a>'; }).join(', ') + '</p>' : '') +
      '<ol class="review-list">' + items + '</ol></section>';
  }

  function bindQuiz(T, lesson) {
    var form = document.getElementById('quiz-form');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (currentLock(lesson)) return go(courseHref(lesson.key));
        var questions = quizOf(lesson).questions;
        var correct = 0;
        var answers = {};
        questions.forEach(function (q) {
          var picked = form.querySelector('input[name="' + q.id + '"]:checked');
          if (picked) answers[q.id] = picked.value;
          if (picked && picked.value === q.answer) correct++;
        });
        var total = questions.length;
        var percent = Math.round(correct * 10000 / total) / 100;
        var id = state.attempts.length + 1;
        var passedNow = percent >= QUIZ.passMark;
        state.attempts.push({ id: id, quiz: lesson.key, correct: correct, total: total, percent: percent, passed: passedNow, answers: answers });
        if (passedNow) state.done[lesson.key] = true;
        save();
        go(courseHref(lesson.key) + '&attempt=' + id);
      });
    }
    var finish = document.getElementById('finish-form');
    if (finish) {
      finish.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var first = firstUnpassedQuiz(T, passedSet(T));
        if (first) return go(courseHref(first.key));
        if (!state.completion) state.completion = { code: randomCode(), completedAt: todayIso() };
        save();
        go('#/sijil');
      });
    }
  }

  // ---- Certificate ----
  function renderCertificate() {
    var c = state.completion;
    setPage('Sijil', siteHeader() +
      '<main class="cert-page"><section class="celebrate">' + BLOBS + CONFETTI +
      '<div class="container celebrate-inner">' +
      '<img class="celebrate-mascot" src="assets/img/mascot-cheer.webp" alt="" width="315" height="288">' +
      '<div class="celebrate-copy"><p class="eyebrow">Kursus selesai</p><h1>Tahniah!</h1>' +
      '<p class="lead">Anda telah berjaya menamatkan kursus ini. Sijil anda sudah sedia untuk dimuat turun.</p></div></div></section>' +
      '<div class="container cert-container"><div class="card certificate-card">' +
      '<div class="ticket"><p class="ticket-kicker">' + icon('award') + 'Sijil Penyelesaian</p>' +
      '<dl class="certificate-details">' +
      '<dt>Nama</dt><dd>' + e(fullName()) + '</dd>' +
      '<dt>Kursus</dt><dd>' + e(COURSE.title) + '</dd>' +
      '<dt>Tarikh</dt><dd>' + e(formatDateMs(c.completedAt)) + '</dd>' +
      '<dt>No. Sijil</dt><dd><span class="cert-code">' + e(c.code) + '</span></dd></dl></div>' +
      '<div class="certificate-actions">' +
      '<button type="button" class="btn btn-primary btn-lg" id="download-btn">' + icon('download') + 'Muat Turun Sijil (PDF)</button>' +
      '<button type="button" class="btn btn-outline btn-lg" id="signout-btn">Selesai / Keluar</button></div>' +
      '<p class="alert alert-info">Selepas memuat turun sijil, tekan "Selesai / Keluar" supaya nama, kemajuan dan sijil anda ' +
      'tidak dipaparkan kepada pengguna seterusnya pada peranti ini. Di komputer awam, simpan fail sijil ' +
      'ke telefon atau e-mel anda dan padamkan salinan daripada komputer tersebut.</p>' +
      '<p class="muted small">' + icon('shield') + 'Ini sijil contoh daripada draf pratonton. Pengesahan sijil hanya tersedia dalam portal sebenar.</p>' +
      '<p><a class="back-link" href="#/kursus">' + icon('back') + 'Kembali ke kursus</a></p>' +
      '</div></div></main>' + siteFooter());
    document.getElementById('signout-btn').addEventListener('click', signOut);
    document.getElementById('download-btn').addEventListener('click', function () {
      if (expireIfIdle() || !state.completion) return go('#/daftar');
      save();
      var data = {
        name: fullName(),
        course_title: COURSE.title,
        date_text: formatDateMs(c.completedAt),
        code: c.code,
        issuer: ISSUER
      };
      certificatePdf(data).then(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'sijil-' + c.code + '.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
      }).catch(function () {
        if (document.getElementById('download-error')) return;
        var p = document.createElement('p');
        p.className = 'alert alert-error';
        p.id = 'download-error';
        p.setAttribute('role', 'alert');
        p.textContent = 'Sijil tidak dapat dijana. Sila cuba lagi.';
        var actions = document.querySelector('.certificate-card .certificate-actions');
        if (actions) actions.parentNode.insertBefore(p, actions);
      });
    });
  }

  // Load one image; resolves with the loaded <img>.
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('Cannot load ' + src)); };
      img.src = src;
    });
  }

  // Same algorithm as certificate_name_layout() in src/CertificatePdf.php.
  // measure(text, sizePt) returns the width in mm. Returns { size: pt, lines: [..] }.
  function nameLayout(measure, name, cfg) {
    var size;
    for (size = cfg.max_size; size >= cfg.min_size; size -= 1) {
      if (measure(name, size) <= cfg.max_width) return { size: size, lines: [name] };
    }
    var chars = Array.from(name);
    var mid = Math.floor(chars.length / 2);
    var split = null;
    chars.forEach(function (ch, i) {
      if (ch === ' ' && (split === null || Math.abs(i - mid) < Math.abs(split - mid))) split = i;
    });
    var lines = split !== null
      ? [chars.slice(0, split).join(''), chars.slice(split + 1).join('')]
      : [chars.slice(0, mid).join(''), chars.slice(mid).join('')];
    size = cfg.min_size;
    while (size > 4 && Math.max(measure(lines[0], size), measure(lines[1], size)) > cfg.max_width) size -= 0.5;
    return { size: size, lines: lines };
  }

  // Draw the certificate on a canvas, using the same layout (in mm) as src/CertificatePdf.php:
  // the template fills the page, the placeholder is covered, then name, date and code are printed.
  // Returns a Promise that resolves with the canvas once the template is drawn.
  function drawCertificate(d) {
    return loadImage(CERT.template).then(function (tpl) {
      var W = 297, H = 210, S = 8; // A4 landscape, 8 px per mm
      var canvas = document.createElement('canvas');
      canvas.width = W * S;
      canvas.height = H * S;
      var g = canvas.getContext('2d');
      var PT = 25.4 / 72; // mm per point
      var sans = 'Helvetica, Arial, sans-serif';
      function rgb(c) { return 'rgb(' + c.join(',') + ')'; }
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, canvas.width, canvas.height);
      g.imageSmoothingQuality = 'high';
      g.drawImage(tpl, 0, 0, W * S, H * S);

      var n = CERT.name;
      g.fillStyle = rgb(n.patch_color);
      g.fillRect(n.patch[0] * S, n.patch[1] * S, n.patch[2] * S, n.patch[3] * S);

      g.textBaseline = 'middle';
      function font(weight, sizePt) {
        g.font = weight + ' ' + (sizePt * PT * S) + 'px ' + sans;
      }
      // One line of text: centred on the page, or left-aligned at x (mm) when x is given.
      function cell(y, h, text, weight, sizePt, color, x) {
        g.fillStyle = color;
        font(weight, sizePt);
        g.textAlign = x === undefined ? 'center' : 'left';
        g.fillText(text, (x === undefined ? W / 2 : x) * S, (y + h / 2) * S);
      }

      var layout = nameLayout(function (t, sizePt) {
        font('bold', sizePt);
        return g.measureText(t).width / S;
      }, d.name, n);
      var lineH = layout.size * 0.3528 * 1.15;
      var top = n.center_y - layout.lines.length * lineH / 2;
      layout.lines.forEach(function (line, i) {
        cell(top + i * lineH, lineH, line, 'bold', layout.size, rgb(n.color));
      });

      var t = CERT.details;
      cell(t.y, t.line_height, CERT.date_label + ': ' + d.date_text, 'normal', t.size, rgb(t.color), t.x);
      cell(t.y + t.line_height, t.line_height, CERT.code_label + ': ' + d.code, 'normal', t.size, rgb(t.color), t.x);
      cell(165.5, 5, 'DRAF / PRATONTON', 'normal', 8, 'rgb(150,150,150)', 62);
      return canvas;
    });
  }
  window.NADI_DRAFT = { drawCertificate: drawCertificate };

  // Build the certificate PDF. Returns a Promise that resolves with a Blob.
  function certificatePdf(d) {
    return drawCertificate(d).then(function (canvas) { return canvasPdf(canvas, d); });
  }

  // Wrap the canvas as a JPEG image in a one-page PDF (A4 landscape).
  function canvasPdf(canvas, d) {
    var b64 = canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
    var bin = atob(b64);
    var jpeg = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) jpeg[i] = bin.charCodeAt(i);

    function utf16Hex(s) {
      var out = 'FEFF';
      for (var k = 0; k < s.length; k++) out += ('000' + s.charCodeAt(k).toString(16).toUpperCase()).slice(-4);
      return '<' + out + '>';
    }
    var parts = [];
    var offsets = [];
    var length = 0;
    function push(chunk) {
      if (typeof chunk === 'string') {
        var bytes = new Uint8Array(chunk.length);
        for (var k = 0; k < chunk.length; k++) bytes[k] = chunk.charCodeAt(k) & 0xff;
        chunk = bytes;
      }
      parts.push(chunk);
      length += chunk.length;
    }
    function obj(n, body) {
      offsets[n] = length;
      push(n + ' 0 obj\n' + body + '\nendobj\n');
    }
    var pw = 841.89, ph = 595.28;
    var content = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] ' +
      '/Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
    obj(4, '<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream');
    offsets[5] = length;
    push('5 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n');
    push(jpeg);
    push('\nendstream\nendobj\n');
    obj(6, '<< /Title ' + utf16Hex('Sijil ' + d.code) + ' /Author ' + utf16Hex(d.issuer) +
      ' /Subject ' + utf16Hex(d.name + ' - ' + d.course_title + ' - ' + d.date_text) +
      ' /Creator ' + utf16Hex('NADI LMS (draf)') + ' >>');
    var xref = length;
    var x = 'xref\n0 7\n0000000000 65535 f \n';
    for (var n = 1; n <= 6; n++) x += ('000000000' + offsets[n]).slice(-10) + ' 00000 n \n';
    push(x + 'trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    return new Blob(parts, { type: 'application/pdf' });
  }

  // ---- Video Intro (mirrors video-intro.php) ----
  function renderVideoIntro() {
    if (!state.learner) return go('#/daftar');
    setPage('Video Pengenalan',
      siteHeader() +
      '<main class="container narrow page-pad">' +
      '<div class="card" style="padding:2rem;text-align:center;max-width:700px;margin:0 auto">' +
      '<h1 style="margin-bottom:0.5rem">Video Pengenalan Program</h1>' +
      '<p class="muted" style="margin-bottom:1.5rem">Tonton video ini sebelum memulakan kursus.</p>' +
      '<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;background:#000;margin-bottom:1.5rem">' +
      '<iframe src="https://www.youtube-nocookie.com/embed/' + e(INTRO_VIDEO_YOUTUBE) + '?rel=0" ' +
      'title="Video Pengenalan Program" frameborder="0" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen ' +
      'style="position:absolute;top:0;left:0;width:100%;height:100%"></iframe>' +
      '</div>' +
      '<div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-outline" id="intro-skip-btn">Langkau Video</button>' +
      '<button type="button" class="btn btn-primary btn-lg" id="intro-continue-btn">Teruskan ke Kursus ' + icon('arrow') + '</button>' +
      '</div></div></main>' + siteFooter());
    function goToCourse() {
      state.introSeen = true;
      save();
      go('#/kursus');
    }
    document.getElementById('intro-skip-btn').addEventListener('click', goToCourse);
    document.getElementById('intro-continue-btn').addEventListener('click', goToCourse);
  }

  // ---- Admin ----
  var ADMIN_PASSWORD = 'nadi2025';
  var ADMIN_SESSION_KEY = 'nadi-admin-v1';

  function adminLoggedIn() {
    try { return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1'; } catch (e) { return false; }
  }
  function adminLogin() {
    try { sessionStorage.setItem(ADMIN_SESSION_KEY, '1'); } catch (e) { /* ignore */ }
  }
  function adminLogout() {
    try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch (e) { /* ignore */ }
    go('#/admin');
  }

  // Collect all learner records stored across both sessionStorage and localStorage keys.
  // In this static draft every tab/session saves its own state; we can only read the current one.
  function getAllLearners() {
    var learners = [];
    var seen = {};
    [storage(false), storage(true)].forEach(function (store) {
      var s = read(store);
      if (s && s.learner) {
        var key = (s.learner.email || '') + '|' + (s.learner.full_name || '');
        if (!seen[key]) {
          seen[key] = true;
          learners.push({
            nama: s.learner.full_name || '-',
            umur: s.learner.age || '-',
            jantina: s.learner.gender || '-',
            email: s.learner.email || '-',
            pekerjaan: s.learner.occupation || '-',
            negeri: s.learner.state || '-',
            daerah: s.learner.district || '-',
            nadi: s.learner.nadi_name || '-',
            selesai: s.completion ? 'Ya' : 'Tidak',
            daftar: s.lastActive ? new Date(s.lastActive).toLocaleString('ms-MY') : '-'
          });
        }
      }
    });
    return learners;
  }

  function renderAdminLogin() {
    setPage('Log Masuk Admin', siteHeader() +
      '<main class="container narrow page-pad">' +
      '<div class="card" style="max-width:420px;margin:3rem auto;padding:2rem">' +
      '<h1 style="margin-bottom:1.5rem">Log Masuk Admin</h1>' +
      '<form id="admin-login-form">' +
      '<div class="field"><label class="label" for="admin-pw">Kata Laluan</label>' +
      '<input class="input" type="password" id="admin-pw" name="password" autocomplete="current-password" required></div>' +
      '<div id="admin-login-err" class="alert alert-error" style="display:none;margin-top:1rem">Kata laluan salah.</div>' +
      '<button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:1.5rem">Log Masuk ' + icon('arrow') + '</button>' +
      '</form></div></main>' + siteFooter());
    document.getElementById('admin-login-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var pw = document.getElementById('admin-pw').value;
      if (pw === ADMIN_PASSWORD) {
        adminLogin();
        go('#/admin/dashboard');
      } else {
        document.getElementById('admin-login-err').style.display = '';
        document.getElementById('admin-pw').value = '';
        document.getElementById('admin-pw').focus();
      }
    });
  }

  function renderAdminDashboard() {
    if (!adminLoggedIn()) return go('#/admin');
    var learners = getAllLearners();
    var rows = learners.length === 0
      ? '<tr><td colspan="10" style="text-align:center;padding:2rem;color:#888">Tiada data pendaftar dalam sesi ini.</td></tr>'
      : learners.map(function (l) {
          return '<tr>' +
            '<td>' + e(l.nama) + '</td>' +
            '<td>' + e(String(l.umur)) + '</td>' +
            '<td>' + e(l.jantina) + '</td>' +
            '<td>' + e(l.email) + '</td>' +
            '<td>' + e(l.pekerjaan) + '</td>' +
            '<td>' + e(l.negeri) + '</td>' +
            '<td>' + e(l.daerah) + '</td>' +
            '<td>' + e(l.nadi) + '</td>' +
            '<td>' + e(l.selesai) + '</td>' +
            '<td style="font-size:0.8em">' + e(l.daftar) + '</td>' +
            '</tr>';
        }).join('');

    setPage('Admin Dashboard',
      '<header class="site-header"><div class="site-header-inner">' +
      '<a class="site-logo" href="#/"><img src="assets/img/logo.svg" alt="NADI" width="108" height="36"></a>' +
      partners() +
      '<button type="button" class="btn btn-outline btn-sm" id="admin-logout-btn" style="margin-left:auto">Log Keluar</button>' +
      '</div></header>' +
      '<main class="container page-pad">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem">' +
      '<h1 style="margin:0">Dashboard Admin</h1>' +
      '<span class="badge">' + learners.length + ' pendaftar</span>' +
      '</div>' +
      '<div style="overflow-x:auto">' +
      '<table style="width:100%;border-collapse:collapse;font-size:0.9em">' +
      '<thead><tr style="background:#0b3c6e;color:#fff">' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Nama</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Umur</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Jantina</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">E-mel</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Pekerjaan</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Negeri</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Daerah</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">NADI</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Selesai</th>' +
      '<th style="padding:0.6rem 0.8rem;text-align:left">Masa Aktif</th>' +
      '</tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
      '</table></div>' +
      '<p class="small muted" style="margin-top:1rem">' + icon('info') + ' Dashboard ini hanya membaca data sesi semasa (browser ini). Data dari sesi/tab lain tidak tersedia dalam versi statik.</p>' +
      '</main>' + siteFooter());
    document.getElementById('admin-logout-btn').addEventListener('click', adminLogout);
  }

  window.addEventListener('hashchange', render);
  render();
})();
