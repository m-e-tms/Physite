<?php
require_once __DIR__ . '/../hub_account.php';
require_once __DIR__ . '/../hub_card.php';
?>
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Q1</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=DM+Serif+Display&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../hub.css?v=25">
  <link rel="stylesheet" href="../../resources/nav/physite-nav.css?v=5" data-physite-nav-css>
  <script src="../../resources/nav/physite-nav.js?v=5" defer data-physite-nav></script>
</head>
<body class="sub-hub has-auth" data-cat="elehre">
<nav class="physite-nav" aria-label="Physite"></nav>
<?php hub_account_bar(); ?>
<header>
  <p class="eyebrow">Fachcurriculum</p>
  <h1>Q1</h1>
  <div class="divider"></div>
</header>
<main class="curriculum">
  <section class="block" id="felder-1">
    <h2>Elektrische Ladung und Felder <span>(Teil 1)</span></h2>
    <div class="gebiet" id="elektrische-ladung">
      <h3>Elektrische Ladung</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_ms/E-Lehre/E-Lehre.html', 'E-Lehre', 'elehre'); ?>
        <?php hub_card('../../content/phy_os/Elektronenladung/Elektron.html', 'Nachweis der Ladung', 'elektron'); ?>
        <?php hub_card('../../content/phy_os/Elektrische_Ladungen/elektrische_Ladungen.html', 'Influenz', 'influenz'); ?>
        <?php hub_card('../../content/phy_os/Stromkreis/stromkreis-1-grundlagen.html', 'Stromkreise', 'stromkreis'); ?>
      </div>
    </div>
    <div class="gebiet" id="elektrisches-feld">
      <h3>Elektrisches Feld</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Coulombsches_Gesetz/CoulombschesGesetzfertig.html', 'Coulombsches Gesetz', 'coulomb'); ?>
        <?php hub_card('../../content/phy_os/Plattenkondensator/Plattenkondensatorfertig.html', 'Plattenkondensator', 'kondensator'); ?>
      </div>
    </div>
    <div class="gebiet" id="bewegung-e-feld">
      <h3>Bewegung im elektrischen Feld</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Braunsche_Roehre/index.html', 'Braunsche Röhre', 'roehre'); ?>
      </div>
    </div>
  </section>
  <section class="block" id="felder-2">
    <h2>Elektrische Ladung und Felder <span>(Teil 2)</span></h2>
    <div class="gebiet" id="bewegung-b-feld">
      <h3>Bewegung im magnetischen Feld</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_ms/Magnetismus/index.html', 'Magnetismus', 'magnetismus'); ?>
        <?php hub_card('../../content/phy_ms/E-Lehre/lorentzkraft_2.html', 'Lorentzkraft', 'lorentz'); ?>
        <?php hub_card('../../content/phy_os/Magnetfeld/lernseite_magnetfeld.html', 'Ladungen im Magnetfeld', 'ladungen-b'); ?>
        <?php hub_card('../../content/phy_os/Magnetfeld/lernseite_magnetfeld_kombiniert.html', 'Homogenes Magnetfeld', 'homogen'); ?>
        <?php hub_card('../../content/phy_os/Kreisbahnen/index.html', 'Teilchenbahnen', 'bahnen'); ?>
        <?php hub_card('../../content/phy_os/Hall_Effekt/halleffekt-1-geschichte.html', 'Hall-Effekt', 'hall'); ?>
      </div>
    </div>
    <div class="gebiet" id="elektrodynamik">
      <h3>Elektrodynamik</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_ms/E-Lehre/elektromagnetismus.html', 'Elektromagnetismus', 'emagnet'); ?>
        <?php hub_card('../../content/phy_ms/E-Lehre/induktionsgesetz.html', 'Induktionsgesetz', 'induktion'); ?>
        <?php hub_card('../../content/phy_os/Induktion_Wellen/induktion.html', 'Induktion und Wellen', 'indwelle'); ?>
        <?php hub_card('../../content/phy_os/Schwingkreis/index.html', 'Schwingkreis', 'schwingkreis'); ?>
        <?php hub_card('../../content/phy_os/Schwingungen_Vergleich/index.html', 'Schwingungsvergleich', 'vergleich'); ?>
      </div>
    </div>
  </section>
  <section class="block" id="quanten-licht">
    <h2>Quantenphysik des Lichts</h2>
    <div class="gebiet" id="wellen-licht">
      <h3>Welleneigenschaften des Lichts</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Welleneigenschaften%20des%20Lichts/Licht_Welle.html', 'Lichtwellen', 'lichtwelle'); ?>
      </div>
    </div>
    <div class="gebiet" id="teilchen-licht">
      <h3>Teilcheneigenschaften des Lichts</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Photoeffekt/schritt-1-geschichte.html', 'Photoeffekt', 'photoeffekt'); ?>
      </div>
    </div>
    <div class="gebiet" id="materiewellen-q1">
      <h3><?php echo topic_icon_tag('materiewelle', 'topic-ico'); ?>Welleneigenschaften der Materie</h3>
      <p class="empty-note">Noch keine Infoseiten.</p>
    </div>
  </section>
</main>
<p class="back-row"><a href="../Hub_Themen/Hub_Themen.php">← Zurück zum Hub</a></p>
<footer class="page-foot">Thomas Mann Schule · Physik · <a href="https://icons8.com" target="_blank" rel="noopener">Icons von Icons8</a></footer>
</body>
</html>
