<?php
require_once __DIR__ . '/../hub_account.php';
require_once __DIR__ . '/../hub_card.php';
?>
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Q2</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=DM+Serif+Display&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../hub.css?v=25">
  <link rel="stylesheet" href="../../resources/nav/physite-nav.css?v=5" data-physite-nav-css>
  <script src="../../resources/nav/physite-nav.js?v=5" defer data-physite-nav></script>
</head>
<body class="sub-hub has-auth" data-cat="oberstufe">
<nav class="physite-nav" aria-label="Physite"></nav>
<?php hub_account_bar(); ?>
<header>
  <p class="eyebrow">Fachcurriculum</p>
  <h1>Q2</h1>
  <div class="divider"></div>
</header>
<main class="curriculum">
  <section class="block" id="quanten-atom">
    <h2>Quantenphysik des Atoms</h2>
    <div class="gebiet" id="energie-atome">
      <h3>Energieabsorption und -emission von Atomen</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Quanten/quanten.html', 'Energieabsorption', 'energie'); ?>
        <?php hub_card('../../content/phy_os/Quanten/frank%20hertz.html', 'Franck-Hertz', 'franck'); ?>
      </div>
    </div>
    <div class="gebiet" id="materiewellen-q2">
      <h3><?php echo topic_icon_tag('materiewelle', 'topic-ico'); ?>Welleneigenschaften der Materie</h3>
      <p class="empty-note">Noch keine Infoseiten.</p>
    </div>
    <div class="gebiet" id="atommodell">
      <h3><?php echo topic_icon_tag('atommodell', 'topic-ico'); ?>Quantenphysikalisches Atommodell</h3>
      <p class="empty-note">Noch keine Infoseiten.</p>
    </div>
    <div class="gebiet" id="quantenobjekte">
      <h3><?php echo topic_icon_tag('quantenobjekte', 'topic-ico'); ?>Quantenobjekte</h3>
      <p class="empty-note">Noch keine Infoseiten.</p>
    </div>
  </section>
  <section class="block" id="vertiefung">
    <h2>Mögliche Vertiefungsthemen</h2>
    <ul class="topic-list">
      <li><?php echo topic_icon_tag('astronomie', 'topic-ico'); ?>Astronomie und Astrophysik</li>
      <li><?php echo topic_icon_tag('festkoerper', 'topic-ico'); ?>Festkörperphysik</li>
      <li><?php echo topic_icon_tag('relativitaet', 'topic-ico'); ?>Relativitätstheorie</li>
      <li><?php echo topic_icon_tag('thermo', 'topic-ico'); ?>Thermodynamik</li>
      <li><?php echo topic_icon_tag('kern', 'topic-ico'); ?>Kernphysik</li>
      <li><?php echo topic_icon_tag('teilchen', 'topic-ico'); ?>Elementarteilchenphysik</li>
    </ul>
    <p class="empty-note">Noch keine Infoseiten.</p>
  </section>
</main>
<p class="back-row"><a href="../Hub_Themen/Hub_Themen.php">← Zurück zum Hub</a></p>
<footer class="page-foot">Thomas Mann Schule · Physik · <a href="https://icons8.com" target="_blank" rel="noopener">Icons von Icons8</a></footer>
</body>
</html>
