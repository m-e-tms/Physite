<?php
require_once __DIR__ . '/../hub_account.php';
require_once __DIR__ . '/../topic_icons.php';

$stages = [
    [
        'title' => 'E',
        'href' => '../Sub_Hubs/Sub_Hub_E.php',
        'topics' => [
            ['Kinematik', 'kinematik'],
            ['Dynamik', 'dynamik'],
            ['Kreisbewegung', 'kreisbewegung'],
            ['Gravitation', 'gravitation'],
            ['Mechanische Schwingungen und Wellen', 'schwingungen'],
            ['Welleneigenschaften des Lichts', 'licht'],
        ],
    ],
    [
        'title' => 'Q1',
        'href' => '../Sub_Hubs/Sub_Hub_Q1.php',
        'topics' => [
            ['Elektrische Ladung', 'ladung'],
            ['Elektrisches Feld', 'efeld'],
            ['Bewegung im elektrischen Feld', 'ebewegung'],
            ['Bewegung im magnetischen Feld', 'magnet'],
            ['Elektrodynamik', 'elektrodynamik'],
            ['Welleneigenschaften des Lichts', 'licht'],
            ['Teilcheneigenschaften des Lichts', 'teilchen-licht'],
            ['Welleneigenschaften der Materie', 'materiewelle'],
        ],
    ],
    [
        'title' => 'Q2',
        'href' => '../Sub_Hubs/Sub_Hub_Q2.php',
        'topics' => [
            ['Energieabsorption und -emission von Atomen', 'energie'],
            ['Welleneigenschaften der Materie', 'materiewelle'],
            ['Quantenphysikalisches Atommodell', 'atommodell'],
            ['Quantenobjekte', 'quantenobjekte'],
            ['Astronomie und Astrophysik', 'astronomie'],
            ['Festkörperphysik', 'festkoerper'],
            ['Relativitätstheorie', 'relativitaet'],
            ['Thermodynamik', 'thermo'],
            ['Kernphysik', 'kern'],
            ['Elementarteilchenphysik', 'teilchen'],
        ],
    ],
    [
        'title' => 'Spiele',
        'href' => '../Sub_Hubs/Sub_Hub_Games.php',
        'topics' => [
            ['Kopfrechnen', 'kopfrechnen'],
            ['Rätsel', 'raetsel'],
            ['Stochastik', 'stochastik'],
            ['Untersee', 'untersee'],
        ],
    ],
];
?>
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hub – Fachcurriculum</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=DM+Serif+Display&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../hub.css?v=25">
  <link rel="stylesheet" href="../../resources/nav/physite-nav.css?v=5" data-physite-nav-css>
  <script src="../../resources/nav/physite-nav.js?v=5" defer data-physite-nav></script>
</head>
<body class="hub-themen has-auth stage-home">
<nav class="physite-nav" aria-label="Physite"></nav>
<?php hub_account_bar(); ?>

<main class="stage-row">
<?php foreach ($stages as $stage): ?>
  <a class="stage-card" href="<?php echo htmlspecialchars($stage['href'], ENT_QUOTES, 'UTF-8'); ?>">
    <div class="card-bg"></div>
    <div class="card-orb"></div>
    <div class="stage-face">
      <p class="stage-title"><?php echo htmlspecialchars($stage['title'], ENT_QUOTES, 'UTF-8'); ?></p>
      <span class="card-arrow">Öffnen →</span>
    </div>
    <ul class="stage-topics">
      <?php foreach ($stage['topics'] as $topic): ?>
        <li><?php echo topic_icon_tag($topic[1], 'topic-ico'); ?><?php echo htmlspecialchars($topic[0], ENT_QUOTES, 'UTF-8'); ?></li>
      <?php endforeach; ?>
    </ul>
  </a>
<?php endforeach; ?>
</main>
</body>
</html>
