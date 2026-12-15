<!DOCTYPE html>
<html>
<head>

  <meta charset="UTF-8">
  <link rel="stylesheet" href="../Vorlage_Standard/test.css">

<link rel="stylesheet" href="../nav/physite-nav.css" data-physite-nav-css>
<script src="../nav/physite-nav.js" defer data-physite-nav></script>
</head>
<body>

  <nav class="physite-nav" aria-label="Physite"></nav>

<div class="card">
  <div class="widget">
<h1>Füge hier deine Überschrift ein.</h1>
<p align="left">Hier dein Text.</p>
<canvas></canvas>
</div>
</div>
<br>

<!-- Für PHP-Quiz, ggb. in eine "Card" -->
<div class="card">
<h1>Quiz</h1>


<!-- Nach dem Abschluss des Quizes. Bei dieser Verwendung als PHP-Datei speichern. Ansonsten entfernen (bis <form)-->
<div class="widget">
<?php
$score = $_POST["score"] ?? $_GET["score"] ?? 0;
$tasknumber = isset($_POST['tasknumber']) ? $_POST['tasknumber'] : (isset($_GET['tasknumber']) ? $_GET['tasknumber'] - 1 : 0);
echo "<p>Du hast das Quiz abgeschlossen.</p>";
echo "<p>Punkte: $score</p>";
echo "<p>Bearbeitete Aufgaben: $tasknumber</p>";
?>


<form action="Vorlagequizphp.php" method="post">  <!-- Php Seitennamen einfügen -->
    <input type="hidden" name="score" value="0">
    <input type="hidden" name="tasknumber" value="1">
    <div class="buttons">
    <button type="submit">Quiz starten</button>
    </div>
</form>
</div>
<p align="left">Gebrauchsanweisung</p>
</div>
<br>

</body>
</html>