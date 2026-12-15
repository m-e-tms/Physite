<?php
require_once __DIR__ . '/../hub_account.php';
require_once __DIR__ . '/../hub_card.php';
?>
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>E</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=DM+Serif+Display&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../hub.css?v=25">
  <link rel="stylesheet" href="../../resources/nav/physite-nav.css?v=5" data-physite-nav-css>
  <script src="../../resources/nav/physite-nav.js?v=5" defer data-physite-nav></script>
</head>
<body class="sub-hub has-auth" data-cat="ejahrgang">
<nav class="physite-nav" aria-label="Physite"></nav>
<?php hub_account_bar(); ?>
<header>
  <p class="eyebrow">Fachcurriculum</p>
  <h1>E</h1>
  <div class="divider"></div>
</header>
<main class="curriculum">
  <section class="block" id="mechanik">
    <h2>Mechanik</h2>
    <div class="gebiet" id="kinematik">
      <h3>Kinematik</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_ms/Bewegungen/bewegung.html', 'Bewegung', 'bewegung'); ?>
        <?php hub_card('../../content/phy_os/Diagramme/Diagramme.html', 'Diagramme', 'diagramme'); ?>
        <?php hub_card('../../content/phy_os/Wuerfe/wurf_simulation.html', 'Würfe', 'wuerfe'); ?>
        <?php hub_card('../../content/phy_os/Mechanik/Bungee.html', 'Bungee', 'bungee'); ?>
      </div>
    </div>
    <div class="gebiet" id="dynamik">
      <h3>Dynamik</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Kraft_Reibung/Kraft,Trägheit,Reibung.html', 'Kraft/Reibung', 'kraft'); ?>
        <?php hub_card('../../content/phy_os/Impuls/index.html', 'Impulse', 'impuls'); ?>
      </div>
    </div>
    <div class="gebiet" id="kreisbewegung">
      <h3>Kreisbewegung</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Kreisbewegung/BahnWinkelgeschwindigkeit.php', 'Winkelgeschwindigkeit', 'winkel'); ?>
        <?php hub_card('../../content/phy_os/Kreisbewegung/Zentripetalkraft.html', 'Zentripetalkraft', 'zentripetal'); ?>
      </div>
    </div>
    <div class="gebiet" id="gravitation">
      <h3>Gravitation</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Kreisbewegung/Gravitationsgesetz.html', 'Gravitationsgesetz', 'gravgesetz'); ?>
        <?php hub_card('../../content/phy_os/Kreisbewegung/Satellitenbahnen.html', 'Satellitenbahnen', 'satellit'); ?>
      </div>
    </div>
  </section>
  <section class="block" id="schwingungen">
    <h2>Schwingungen und Wellen</h2>
    <div class="gebiet" id="mechanische-wellen">
      <h3>Mechanische Schwingungen und Wellen</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Schwingungen_und_Wellen/Schwingungen_und_Wellen.html', 'Schwingungen/Wellen', 'schwingung'); ?>
        <?php hub_card('../../content/phy_os/Stehende_Wellen/stehende_wellen.html', 'Stehende Wellen', 'stehend'); ?>
        <?php hub_card('../../content/phy_ms/Fadenpendel/index.html', 'Fadenpendel', 'pendel'); ?>
        <?php hub_card('../../content/phy_os/Dopplereffekt/index.html', 'Dopplereffekt', 'doppler'); ?>
      </div>
    </div>
    <div class="gebiet" id="licht">
      <h3>Welleneigenschaften des Lichts</h3>
      <div class="grid compact">
        <?php hub_card('../../content/phy_os/Welleneigenschaften%20des%20Lichts/Licht_Welle.html', 'Lichtwellen', 'lichtwelle'); ?>
        <?php hub_card('../../content/phy_ms/MittelstufeOptik/programmiert_Infoseite_Optik_Mittelstufe.html', 'Optik', 'optik'); ?>
      </div>
    </div>
  </section>
</main>
<p class="back-row"><a href="../Hub_Themen/Hub_Themen.php">← Zurück zum Hub</a></p>
<footer class="page-foot">Thomas Mann Schule · Physik · <a href="https://icons8.com" target="_blank" rel="noopener">Icons von Icons8</a></footer>
</body>
</html>
