<?php
session_start();
$storyData = [

   

    '1a' => [
        'paragraphs' => [
             'Feucht durchdringt das Wasser die Kleidung, macht sie schwer und legt sich nass und kalt auf deine Haut. Ein Sprühregen besprenkelt dein schmerzendes Gesicht, es rinnt kühl über die Wunde an deiner Stirn.',
            'Irgendwo kreischt eine Sirene, dann wird es lauter, verkrallt sich in dein Ohr. Stöhnend richtest du dich auf und reibst dir einen Film aus verdünntem Blut von der Stirn. In dem knöcheltiefen Wasser schwimmen grau und tot gesprengte Metalltrümmer. Licht flackert über die ganze Länge eines fensterlosen Metalltunnels.',
            '„Wo…? Wo bin ich?“',
            'Du bist Ingenieur. Von einer Eliteuni graduiert. Du bist irgendwo, ganz weit fort von Familie, Freunden, deiner Heimatstadt…',
            'Aber wo du bist, weißt du nicht.',
            'Du folgst dem Gang mehrere Meter, bis du schließlich vor einem Bullauge stehen bleibst. Von draußen presst sich tiefschwarzes, trübes Wasser an die Scheibe. Da weißt du wieder: Du bist 10.000 Meter unter der Oberfläche. Unter tausenden Tonnen eiskalten Meerwassers in einer Tiefseestation. Dir läuft es kalt den Rücken hinunter.',
            'Die Sirene reißt dich fort von der Scheibe, von der wiedergekommenen Erinnerung. Zügig folgst du dem Gang. Schließlich gelangst du keuchend zu einer offenstehenden Tür.',
            'Deine Augen brauchen einen Moment, um sich an die Dunkelheit im Raum zu gewöhnen. Schwarze Monitore starren dich an, eine rote Kontrollleuchte blickt.',
            'Der Zentralcomputer lässt sich nicht einschalten. Zunehmend nervös tippst du auf den Ein-Schalter. Dein Blick wandert zu dem Kabeldschungel unter der Decke. Anscheinend ist irgendeines durchgebrannt. Laut fluchend brichst du das Gehäuse des Computers auf und reißt den offensichtlich defekten 24V-Notfall-Akku heraus.',
        ],
        'puzzle' => [
            'question'      => 'Du hast mehrere 6V Akkus sowie Kupferkabel und Klemmen zur Verfügung. Wie verbindest du die Akkus mit dem Computer?',
            'correctAnswer' => 'Akkus hintereinander (Reihenschaltung)',
            'wrongAnswer'   => 'Jeden Akku direkt mit dem Computer (Parallelschaltung)',
        ],
    ],

    '1b' => [
        'paragraphs' => [
            'Der Bildschirm bleibt schwarz. Du zögerst.',
'Anscheinend hast du eine Unterspannung. In jedem Akku muss der Strom 6V durchlaufen. Wenn die Akkus parallelgeschaltet sind, kann ein Elektron diese Spannung nur einmal durchlaufen.',
'Du schaltest die Akkus in einer Reihe an.',
'Der Bildschirm blinkt auf.',
'Du wischst dir einen Schweißtropfen von der Stirn. Dieses Mal hast du noch Glück gehabt.',],
        
        // Kein 'puzzle'-Eintrag -> Station 1B hat bewusst KEIN Rätsel.
    ],

    '2' => [
        'paragraphs' => [
            'Du fühlst dich wie die durchgebrannte Stelle in einem Schaltkreis. Das ganze System, die ganze Tiefseestation ist defekt und verschmoddert. Der Fiepton in deinem Kopf ist die Warnmeldung vom System.',
            'Einer der Monitore blinkt auf.',            
            'Kritischer Status. Mehrere Schäden an der Station festgestellt.',            
            'Ermittle Priorität der Fehler…',            
            'Priorität Rot. Stromversorgung des Lebenserhaltungssystems ausgefallen.',
            'Rufe Stationsplan auf…',
            'Der Plan zeigt dir ein Notfall-U-Boot im Dock der Station. Es hängt am selben Stromnetz wie die Lebenserhaltung.',
            'Rufe Daten der Stromquelle auf…',
            'Fünf Minuten später stößt du, mit so viel Kabel, wie du tragen kannst, beladen, in einen Gang am anderen Ende der Station vor. Vielleicht bildest du es dir nur ein, aber die Luft kommt dir schon stickig und schwer vor. Irgendwo in den Wänden knackt es leise, wie Metall, das unter Last nachgibt.',            
            'Bevor du vollends verzweifeln kannst, findest du die durchgeschmorte Stelle des Kabels.',            
            'Durch das Terminal hast du folgende Daten über die Stromquelle erhalten: ',            
            'Betriebsstrom der Lebenserhaltung (I): 10 A',
            'Maximaler Gesamtwiderstand (R): 0,060 Ω ',
            'Maximal sichere Stromdichte (𝐽𝑚𝑎𝑥): 5 A/mm²',
            'Im Lager hast du nur noch zwei fertige, vorkonfektionierte Kabeltrommeln mit festen Anschlüssen gefunden. Du zögerst. Dein Kopf rattert: „Ich muss doch auf die maximale Stromdichte achten? Und was ist, wenn der Widerstand zu niedrig ist? Kommt es dann nicht zu einem Überstrom, der das Kabel oder die Lebenserhaltung grillt?“',            
        ],
        'puzzle' => [
            'question'      => 'Welches Kabel solltest du wählen?',
            'correctAnswer' => 'Kabel B (Reinkupfer): Querschnitt: 4 mm² | Gesamtwiderstand: 0,015 Ω',
            'wrongAnswer'   => 'Kabel A (Aluminium-Legierung): Querschnitt: 1 mm² | Gesamtwiderstand: 0,060 Ω',
        ],
    ],

    '3' => [
        'paragraphs' => [
            'Das Reinkupfer-Kabel ist angeschlossen.',
            'Du zweifelst, ob das Lebenserhaltungssystem wirklich wieder funktioniert. Dir ist seltsam kalt.',
            'Als Ingenieur ist dir natürlich klar, dass Spannung vom Versorger und nicht vom Kabel abhängig sind. Eine zu hohe Stromdichte lässt das Kabel jedoch durchbrennen. Kein Grund, sich Sorgen zu machen.',
            'Du hast eine Decke und Kopfschmerztabletten gefunden und richtest es dir im Kontrollzentrum ein. ',
            'Du schaust hunderte kleine Fehlermeldungen durch. Das Notfall-U-Boot ist nicht aufgeladen. Du massierst dir die Schläfen.',
            'Geschätzte Ladezeit: 1h 39min',
            'Priorität Gelb. Elektronische Steuerung der Ladeeinrichtung liegt frei…',
            'Kein Handlungsbedarf',
            'Täuschst du dich, oder neigen sich die Wände der Station nach innen. Ständig hast du ein Knacken wie von brechendem Titan in den Ohren. Keine Fehlermeldung am Panel. Du reibst dir die Gänsehaut an deinen Armen.',
            'Du musst hier raus.',
            'Ein penetranter Fiep-Ton vom Panel.',
            'Kritischer Status.',
            'Feuchtigkeit detektiert.',
            'Ruhig bleiben. Die Leitung zum U-Boot muss isoliert werden. Sonst kommt es zum Kurzschluss.',
            'Du rennst zum Materiallager. Panisch wühlst du in den überall verstreuten, aufgerissenen Paketen und schaust in den chaotischen Schränken. Du hörst das Blut in deinem Kopf rauschen. Sortier deine Gedanken. Sortier deine Gedanken.',
            'Kein Isolierband zu finden.',
            'Ein Eimer Speisefett aus der Kantine. Ein Stapel alter Latzhosen. Mehr gibt es nicht.',
            'Du musst dir anders helfen.',
        ],
        'puzzle' => [
            'question'      => 'Mit welchem Material kannst du die freiliegende Leitung zum U-Boot provisorisch isolieren, um Zeit zu gewinnen, bis du mit dem U-Boot evakuieren kannst?',
            'correctAnswer' => 'Speisefett',
            'wrongAnswer'   => 'alte Latzhosen',
        ],
    ],

    'r1' => [
        'paragraphs' => [
            'Die Isolierung hält. ',
'Du traust ihr trotzdem nicht. Du sitzt im Schein des Panels, die Decke um die Schultern, den Blick auf der Leitung zum Boot, und wartest auf das Zischen, den Funken, den Geruch von Verschmortem. Er kommt nicht. Irgendwo über dir tropft es gleichmäßig. Die Feuchtigkeit tastet die Wände ab wie ein Blinder, findet Fugen, sammelt sich zu Rinnsalen, aber das Kabel unter deinen Fingerspitzen bleibt nur warm. ',
'Eine Stunde und neununddreißig Minuten sind lang, wenn man sie in einer Blechbüchse unter zehn Kilometern Wasser verbringt. Du zählst sie nicht, du hörst ihnen zu. Das Knacken in den Wänden, das dich vorhin fast um den Verstand gebracht hat, ist leiser geworden, ein Murmeln, an das du dich beinahe gewöhnst. Du sprichst mit der Station, halblaut, wie mit einem Kranken: Halt durch, noch ein bisschen. Dass dir niemand antwortet, fällt dir erst später auf. ',
'Dann ein Ton, der kein Alarm ist. ',
'Ladevorgang abgeschlossen. ',
'Notfall-U-Boot: 100 %. Einsatzbereit. ',
'Du liest es zweimal. Etwas in dir, das seit dem Erwachen verkrampft war, lässt los. Du schlägst die Decke zurück und stehst auf, und deine Knie zittern. ',
'Der Gang zum Dock ist derselbe, durch den du mit Kabeln beladen gestolpert bist: weiß, steril, im toten Licht der LEDs. Am Bullauge bleibst du stehen. Das Schwarz dahinter bewegt sich nicht, es wartet. Du gehst weiter und legst im Vorbeigehen die Hand an die kalte Wand, nur kurz. Es ist seltsam, etwas zu verlassen, das man mit den eigenen Händen am Laufen gehalten hat. ',
'Im Dock wartet das Boot. Du kletterst hinein, schließt die Luke über dir und legst die Hand auf den Hebel. Die Klammern lösen sich mit einem Klang, der nach Abschied klingt und doch nur Metall ist. ',
'Das Boot sinkt einen Atemzug lang ab, dann trägt der Auftrieb es nach oben. Durch das Sichtfenster siehst du die Lichter der Station kleiner werden, bis du sie nicht mehr von der Dunkelheit unterscheiden kannst. Danach gibt es lange nur die Zahlen auf dem Display: neuntausend, achttausend, siebentausend. Du ziehst die Knie an die Brust. Irgendwann ist das Schwarz vor dem Fenster nicht mehr ganz schwarz. Es wird zu Tinte, zu Nachtblau, zu einem Blau, das du fast vergessen hattest. ',
'Das Boot durchstößt die Oberfläche mit einem Ruck. Wellen schlagen über das Fenster, dann wird es hell, so hell, dass du die Augen zukneifst. Als du die Luke öffnest, schlägt dir Wind ins Gesicht, kalt und voller Salz. Möwen. Brandung. Über dir ein Himmel, der größer ist, als du ihn in Erinnerung hattest. ',
'Im Boot knackt das Funkgerät. Eine Stimme, weit weg, verzerrt, aber menschlich: „… bitte melden. Hören Sie uns? Wo sind Sie?“ ',
'Auf dem Display blinkt eine Position. Zum ersten Mal seit dem Erwachen musst du nicht raten. Du nimmst das Mikrofon und sagst es ihnen. ',

        ],
    ],


    '4' => [
        'paragraphs' => [
            'Zuerst ist es nur ein Geruch. ',
'Süßlich und beißend zieht er durch die Lüftungsschächte, der Gestank von verschmortem Kunststoff, und legt sich dir auf die Zunge. Du hebst den Kopf. Das Knacken in den Wänden hat aufgehört, und in der plötzlichen Stille hörst du nur dein eigenes Blut, das Rauschen in den Ohren, den flachen Atem. Du wartest darauf, dass jemand sagt, du bildest dir das nur ein. Es bleibt still. ',
'Dann knallt es hinter den Verkleidungen, laut wie ein Peitschenhieb. ',
'Das Licht stürzt ab. Die Gangleuchten pulsieren, gleißen auf, erlöschen, und blaue Funken tanzen über die Wand. Irgendwo in diesem Gewirr aus Leitungen, Klemmen und Annahmen hat etwas nachgegeben, das du für sicher gehalten hast. Du hattest deine Entscheidung getroffen. Ein Fehler im System, und du bist ein Teil davon. ',
'Die Notbeleuchtung springt an und taucht den Gang in ein Rot, das aussieht wie Blut auf Blech. Auf dem Panel neben dir jagen Zeilen über das Glas: ',
'Kritischer Status. ',
'Elektrischer Defekt. Überspannung im Verteilernetz. ',
'Brandmeldung: Sektion 4, Meerwasser-Elektrolyse. ',
'Gelagerte Stoffe in Sektion 4: Natriumhypochlorit, Salzsäure (Reinigungsmittel), Chlor. ',
'Absaugung Sektion 4: ausgefallen. ',
'Sektion 4. Aus dem Ozean, der die Station zerdrücken will, gewinnt sie ihr Trinkwasser. Das Chlor, das dabei entsteht, lagert in Tanks und Flaschen. Der Wasserstoff, das zweite Produkt der Zellen, wird über eine Absaugung ins Meer geleitet. Unter dem Boden von Sektion 4 laufen außerdem die Leitungen zum Lebenserhaltungssystem und zur Ladestation des Bootes zusammen. Erreicht das Feuer sie, bleibt dir weder Luft noch ein Weg nach oben. ',
'Du rennst. Die Treppe hinunter aufs untere Deck, die Hand am Geländer, das sich schon warm anfühlt. Aus dem Spalt der angelehnten Tür quillt schwarzer Qualm und staut sich unter der Decke, als suche er Platz. Du stemmst die Tür auf. ',
'Dahinter stehen die Elektrolysezellen in Reih und Glied, grau und stumm. Aus einem Schaltschrank an der Stirnwand schlagen Flammen, gelb mit grünlichem Saum, und lecken an den Kabelbündeln entlang. Salzkrusten glitzern auf dem Boden wie Raureif. In der Ecke, in einer gemeinsamen Auffangwanne, starren dich die orangefarbenen Warnzeichen der Tanks an. Zwischen ihnen stehen Kanister mit dem Ätzzeichen, die irgendjemand aus Platzmangel dazugestellt hat. Es riecht nach Schwimmbad, wie in der so weit entfernten Heimat, und verbranntem Haar. ',
'Neben der Tür hängen ein Schlauch an der Brauchwasserleitung und ein roter Gaslöscher. An Wasser fehlt es dir hier unten wahrlich nicht. ',
'Die Flammen haben die Kabelwanne erreicht. Du hast keine Zeit, in Büchern nachzuschlagen. ',

        ],
        'puzzle' => [
            'question'      => 'Womit löschst du den Brand in der Elektrolyse?',
            'correctAnswer' => 'Mit dem Gaslöscher: Kohlendioxid',
            'wrongAnswer'   => 'Mit dem Schlauch: Wasser aus der Brauchwasserleitung',
        ],
    ],

    '5' => [
        'paragraphs' => [
            'Du weißt später nicht mehr, wie lange du gegen das Feuer anrennst. Die Hitze presst dir die Lider zusammen und versengt die Härchen auf deinen Unterarmen, und der Rauch macht aus jedem Atemzug eine Entscheidung. Das Feuer weicht zurück, duckt sich, flackert ein letztes Mal an der Kabelwanne und geht aus. Zurück bleiben Dunkelheit, Qualm und das Ticken von Metall, das abkühlt. ',
'Du lässt die Arme sinken. Deine Hände zittern. Zum ersten Mal seit Stunden atmest du aus, und gerade als du glaubst, dass es für heute genug war, kommt der Knall. ',
'Er kommt nicht aus den Zellen, sondern aus der Wand hinter dir, wo das Löschmitteldepot der Station liegt: eine Batterie schwerer Druckflaschen, mit Ketten in ihre Halterungen gezurrt, gefüllt mit Kohlendioxid. Die Hitze hat sich in den letzten Minuten in die Wand gefressen. Eine Flasche platzt, dann die nächste, dann mehrere zugleich. ',
'Das Zischen beginnt als Flüstern und wird zur Brandung. Aus dem Depot quillt weißer Nebel, in dem Flocken tanzen, trockener, eiskalter Schnee. Er drückt sich aus dem Depot heraus, träge und schwer, füllt die Fugen und Rinnen in den Wänden, wallt lautlos auf dich zu. ',
'Es wird kalt. Kalt, genau wie das Wasser damals, als du die Augen aufgeschlagen hast. Nur dass das Gas lautlos ist und man darin ertrinken kann, ohne nass zu werden. ',
'Die Notbeleuchtung färbt den Nebel rot. Aus den Deckenlautsprechern spricht die Stimme des Systems, gleichmütig wie zuvor: ',
'Kritischer Status. ',
'Atmosphärenwarnung, Deck 1. Sauerstoffgehalt sinkt. ',
'In deinen Schläfen beginnt es zu hämmern. Du atmest schneller, und je schneller du atmest, desto weniger scheint anzukommen. Der Gang vor dir ist nur noch eine Röhre aus Rot und Weiß. An ihrem Ende wartet das Schott zum Versorgungstunnel, zwanzig Meter entfernt. Hinter dir führt die Treppe hinauf zum oberen Deck, zu den Kontrollräumen, zum Dock. ',

        ],
        'puzzle' => [
            'question'      => 'Wohin fliehst du vor dem Gas?',
            'correctAnswer' => 'Du rennst die Treppe hinauf zum oberen Deck.',
            'wrongAnswer'   => 'Du wirfst dich zu Boden und kriechst unter dem Nebel hindurch zum Schott am Ende des Gangs.',
        ],
    ],

    't1' => [
        'paragraphs' => [
            'Du wirfst dich zu Boden, so, wie sie es dir beigebracht haben, und kriechst los. ',
'Unter dir der Nebel. Er ist nicht heiß wie das Feuer, nicht beißend wie der Rauch. Er ist kühl und fast angenehm auf deiner fiebrigen Haut, und die ersten Atemzüge schmecken nach nichts. ',
'Du kommst einen Meter weit. Zwei. Das Hämmern in deinem Kopf rückt in die Ferne und wird zu einem gleichmäßigen Pochen, als schlüge jemand in einem anderen Raum gegen eine Tür. Deine Arme gehorchen dir langsamer. Du denkst: nur einen Moment ausruhen. Du legst die Wange auf den Boden, und der Boden ist fast weich. ',
'Aus den Lautsprechern spricht das System: ',
'Kritischer Status. ',
'Sauerstoffgehalt unter Grenzwert. Priorität Rot. ',
'Das System meldet, was du schon weißt. Das Fiepen in deinem Kopf, das dich seit dem Erwachen begleitet, klingt jetzt wie von weit her. ',
'Dein letzter klarer Gedanke gilt dem Nebel, der neben dir liegt, schwer und still. Er ist nicht aufgestiegen. Er ist hiergeblieben, bei dir, am Boden, und du bist ihm entgegengekrochen. ',
'Du denkst an die Straßen deiner Heimatstadt, an Regen auf einem Dach, das nicht unter zehntausend Metern Wasser liegt. Es ist sehr weit bis dorthin. ',
'Draußen, jenseits der Bullaugen, drückt das Wasser gegen das Metall. Es muss nicht eilen. Irgendwann wird jemand die Station finden oder nicht, das Metall wird nachgeben oder nicht, und in beiden Fällen wird es dunkel sein. ',

        ],
    ],

    't2' => [
        'paragraphs' => [
            'Du nimmst die Stufen, ohne zu zählen. Der Nebel folgt dir, langsamer, als du läufst, und oben wirfst du dich durch das Schott, trittst es hinter dir zu und drehst das Rad, bis es einrastet. Der Nebel bleibt draußen. Du liegst auf dem Boden des oberen Decks und wartest darauf, dass das Atmen leichter wird. ',
'Es wird nicht leichter. ',
'Der Husten, den du für Rauch gehalten hast, sitzt tiefer, als er sollte. Jeder Atemzug brennt, als hättest du Glasscherben geschluckt, und deine Augen tränen, obwohl hier oben kein Qualm hängt. Aus den Lüftungsgittern unter der Decke strömt Umluft, und sie riecht nach Schwimmbad. ',
'Du kriechst ins Kontrollzentrum und ziehst dich am Pult hoch. Auf dem Monitor stehen Zeilen, die vorhin noch nicht da waren: ',
'Kritischer Status. ',
'Gefahrstoff detektiert: Chlor. Konzentration Deck 1: kritisch. Deck 2: steigend. ',
'Ursache: Reaktion von Hypochlorit mit Säure nach Wassereintrag in Sektion 4. ',
'Wassereintrag. Du liest das Wort ein zweites Mal. ',
'Der Gang zum Dock ist nicht lang, vielleicht fünfzehn Meter. Durch die Scheibe am Ende siehst du das Boot im Schacht liegen, voll geladen, einsatzbereit, die Lampe an der Luke grün. Du schaffst die Hälfte. Dann gibt dein Atem nach, die Knie auch, und du sinkst an der Wand nach unten, die Handfläche auf dem kühlen Metall. In deiner Lunge sammelt sich, was nicht hineingehört. ',
'Draußen drückt das Wasser gegen die Hülle, wie es das schon die ganze Zeit tut. Es hat nicht einmal hereinkommen müssen. ',
        ],
    ],

    'r2' => [
        'paragraphs' => [
            'Du nimmst die Stufen, ohne zu zählen. Deine Lunge brennt, und hinter dir steigt der Nebel Stufe um Stufe, langsamer, als du läufst, aber stetig. Oben wirfst du dich durch das Schott, trittst es hinter dir zu und drehst das Rad, bis es einrastet. ',
'Dann liegst du auf dem Boden und atmest. Die Luft hier oben ist abgestanden und warm und schmeckt nach Metall. Sie reicht. Das Hämmern in deinen Schläfen lässt nach. Du lachst kurz, ohne zu wissen, worüber, und musst husten. ',
'Du schleppst dich ins Kontrollzentrum. Auf einem der Monitore steht, was du kaum zu hoffen gewagt hast: ',
'Ladevorgang abgeschlossen. ',
'Notfall-U-Boot: 100 %. Einsatzbereit. ',
'Warnung: Strukturelle Integrität Sektion 4 kritisch. ',
'Das Boot ist voll. Es hat weitergeladen, während du unten gekämpft hast, ohne Aufhebens und ohne Zweifel. ',
'Dann spürst du es. Ein Beben läuft durch den Boden, fährt durch deine Sohlen bis in die Knie, und von unten dröhnt es, als hätte jemand mit der Faust gegen die Außenwand geschlagen. Der Wasserstoff, begreifst du. Das zweite Produkt der Elektrolyse, das die Zellen die ganze Zeit nebenbei erzeugt haben und das du in den letzten Minuten vergessen hast. Irgendwo ist es zum Funken gekommen. ',
'Du rennst. Das Knacken in den Wänden ist zu einem Krachen geworden, das Titan klingt hell und gequält, und irgendwo hinter einer Verkleidung beginnt es zu rauschen. Am Ende des Gangs das Dock. Du lässt dich in die Luke fallen, schlägst sie zu, reißt den Hebel herum. Die Klammern lösen sich, und das Boot gleitet aus seinem Schacht ins Schwarz. ',
'Du drehst dich zum Sichtfenster um, gerade rechtzeitig. ',
'Es geschieht ohne Flamme, in einem Wimpernschlag. Mehr als tausend Atmosphären, die zehn Kilometer lang gegen die Hülle gedrückt haben, finden die Lücke. Die Station faltet sich zusammen wie eine Konservendose in einer Faust. Ein Lichtkranz, ein Schlag, der das Boot wie eine Münze durch die Dunkelheit wirft. Dann ist es dunkel, und die Dunkelheit sieht aus wie vorher. ',
'Das Boot trudelt, fängt sich und steigt. Du hältst dich an den Haltegriffen fest, bis deine Finger taub sind. Die Zahlen auf dem Display werden kleiner, neuntausend, achttausend, und das Schwarz vor dem Fenster wird langsam dünner, nachtblau, dann blau. ',
'Als du oben die Luke aufstemmst, ist es Nacht. Ein feiner Sprühregen legt sich auf dein Gesicht und rinnt kühl über die Wunde an deiner Stirn. Diesmal ist es nur Wasser. Du lässt es laufen. Erst nach einer Weile merkst du, dass das Fiepen in deinen Ohren aufgehört hat, und im Dunkeln hörst du das Meer, das gegen das Boot schlägt, gleichmäßig und ohne Eile. ',
        ],
    ],
];

$endingStations = ['r1', 't1', 't2', 'r2'];

const START_STATION = '1a';
if (isset($_GET['neu']) && $_GET['neu'] === '1') {
    resetSession();
}
function getNextStation(string $current, ?bool $isCorrect, int &$v): string
{
    switch ($current) {

        case '1a':
            // Falsch -> Station 1B | Richtig -> Station 2
            return $isCorrect ? '2' : '1b';

        case '1b':
            // Station 1B hat kein Rätsel -> es geht immer zu Station 2.
            return '2';

        case '2':
            if ($isCorrect) {
                return '3';
            }
            // Falsch: v = 1, Block 1 endet, weiter zu Station 4.
            $v = 1;
            return '4';

        case '3':
            if ($isCorrect) {
                // Richtig -> Ende R1
                return 'r1';
            }
            // Falsch: v = 1, Block 1 endet, weiter zu Station 4.
            $v = 1;
            return '4';

        case '4':
            if (!$isCorrect) {
                // Falsch: v wird zurückgesetzt.
                $v = 0;
            }
            // Richtig: v bleibt unverändert.
            return '5';

        case '5':
            if (!$isCorrect) {
                return 't1';
            }
            // Richtig: abhängig vom aktuellen Wert von v.
            return ($v === 0) ? 't2' : 'r2';
    }

    // Sollte niemals erreicht werden - sicherheitshalber zurück zum Start.
    return START_STATION;
}


function initSessionIfNeeded(): void
{
    if (!isset($_SESSION['station']) || !isset($_SESSION['v'])) {
        $_SESSION['station'] = START_STATION;
        $_SESSION['v'] = 0; // Zu Beginn gilt immer: $v = 0
    }
}

function resetSession(): void
{
    $_SESSION['station'] = START_STATION;
    $_SESSION['v'] = 0;
}

initSessionIfNeeded();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $action = $_POST['action'] ?? '';

    if ($action === 'restart') {
        // Geschichte komplett neu starten.
        resetSession();
    }

    if ($action === 'advance') {
        // "Weiter"-Klick bei einer Station OHNE Rätsel (z.B. Station 1B).
        // Nur erlaubt, wenn die aktuelle Station wirklich kein Rätsel hat und
        // kein Ende ist - sonst könnte man per manipuliertem Formular
        // Rätsel überspringen.
        $current = $_SESSION['station'];
        if (isset($storyData[$current])
            && !isset($storyData[$current]['puzzle'])
            && !in_array($current, $endingStations, true)) {
            $v = $_SESSION['v'];
            $_SESSION['station'] = getNextStation($current, null, $v);
            $_SESSION['v'] = $v;
        }
    }

    if ($action === 'answer') {
        // Eine Rätsel-Antwort wurde abgeschickt.
        $current = $_SESSION['station'];
        $gegebeneAntwort = $_POST['value'] ?? '';

        // Nur auswerten, wenn die aktuelle Station wirklich ein Rätsel hat
        // (Schutz gegen manipulierte/verspätete Formular-Übermittlungen).
        if (isset($storyData[$current]['puzzle'])) {
            $korrekteAntwort = $storyData[$current]['puzzle']['correctAnswer'];
            $isCorrect = ($gegebeneAntwort === $korrekteAntwort);

            $v = $_SESSION['v'];
            $_SESSION['station'] = getNextStation($current, $isCorrect, $v);
            $_SESSION['v'] = $v;
        }
    }

    // Redirect (PRG-Pattern).
    header('Location: ' . $_SERVER['PHP_SELF']);
    exit;
}

$currentKey = $_SESSION['station'];

// Sicherheits-Fallback: Falls die gespeicherte Station aus irgendeinem
// Grund nicht (mehr) existiert, springen wir zurück zum Anfang.
if (!isset($storyData[$currentKey])) {
    resetSession();
    $currentKey = $_SESSION['station'];
}

$currentStation = $storyData[$currentKey];
$hasPuzzle      = isset($currentStation['puzzle']);
$isEnding       = in_array($currentKey, $endingStations, true);

// Die beiden Button-Texte für ein eventuelles Rätsel ermitteln.
// 'correctAnswer' ist der Text des richtigen Buttons (wird weiter unten
// im POST-Handling auch zum Auswerten verglichen). 'wrongAnswer' ist der
// Text des falschen Buttons; fehlt das Feld, wird "Falsch" verwendet.
$answerTexts = [];
if ($hasPuzzle) {
    $correctText = $currentStation['puzzle']['correctAnswer'];
    $wrongText   = $currentStation['puzzle']['wrongAnswer'] ?? 'Falsch';
    $answerTexts = [$correctText, $wrongText];

    // Reihenfolge zufällig mischen: Ohne diesen Schritt würde der
    // richtige Button immer an der GLEICHEN Position (z.B. immer links)
    // erscheinen - das wäre selbst dann ein erkennbares Muster, wenn im
    // Quelltext sonst nichts verrät, welcher Button richtig ist.
    shuffle($answerTexts);
}

// Diese Daten werden ans JavaScript übergeben. Welcher der beiden Texte
// (Index 0 oder 1) tatsächlich RICHTIG ist, wird bewusst NICHT
// mitgeschickt - das bleibt ausschließlich serverseitig bekannt und wird
// erst nach dem Absenden der Antwort ausgewertet.
$jsData = [
    'stationKey' => $currentKey,
    'paragraphs' => $currentStation['paragraphs'],
    'hasPuzzle'  => $hasPuzzle,
    'isEnding'   => $isEnding,
    'question'   => $hasPuzzle ? $currentStation['puzzle']['question'] : null,
    'answers'    => $hasPuzzle ? $answerTexts : null,
];

// JSON_HEX_* sorgt dafür, dass Sonderzeichen wie < > & ' " im JSON
// escaped werden - so kann der Text gefahrlos in ein <script>-Tag
// eingebettet werden.
$jsDataJson = json_encode(
    $jsData,
    JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE
);
?>
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Rätselgeschichte</title>
<style>
   
    * { box-sizing: border-box; }

    body {
        margin: 0;
        padding: 0;
        background: #ffffff;
        color: #1a1a1a;
        font-family: Georgia, 'Times New Roman', serif;
        display: flex;
        justify-content: center;
    }

    #page {
        width: 100%;
        max-width: 700px;
        padding: 10vh 24px 20vh 24px;
        min-height: 100vh;
    }

    #story p {
        font-size: 1.15rem;
        line-height: 1.8;
        margin: 0 0 1.6em 0;
        white-space: pre-wrap;
    }

    /* Blinkender Cursor am Ende des gerade getippten Absatzes */
    .cursor {
        display: inline-block;
        width: 2px;
        height: 1.1em;
        vertical-align: text-bottom;
        background: #1a1a1a;
        margin-left: 1px;
        animation: blink 1s step-end infinite;
    }
    @keyframes blink {
        50% { opacity: 0; }
    }

    #continueHint {
        font-size: 0.85rem;
        color: #999999;
        letter-spacing: 0.03em;
        margin: -0.8em 0 2em 0;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.6s ease;
    }
    #continueHint.visible { opacity: 1; }

    /* Rätsel-Bereich */
    #puzzleArea {
        margin-top: 2.5em;
        padding-top: 1.5em;
        border-top: 1px solid #eaeaea;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.6s ease;
    }
    #puzzleArea.visible {
        opacity: 1;
        pointer-events: auto;
    }

    #puzzleQuestion {
        font-size: 1.1rem;
        margin-bottom: 1.4em;
        line-height: 1.7;
    }

    .answerButtons {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .answerBtn {
        font-family: inherit;
        font-size: 1rem;
        padding: 12px 20px;
        width: 100%;
        text-align: left;
        line-height: 1.5;
        border: 1px solid #1a1a1a;
        background: #ffffff;
        color: #1a1a1a;
        cursor: pointer;
        border-radius: 3px;
        transition: background 0.2s ease, color 0.2s ease, opacity 0.2s ease;
    }
    .answerBtn:hover:not(:disabled) {
        background: #1a1a1a;
        color: #ffffff;
    }
    .answerBtn:disabled {
        cursor: default;
        opacity: 0.4;
    }
    .answerBtn.selected {
        background: #1a1a1a;
        color: #ffffff;
        opacity: 1;
    }

    /* Formulare für "Weiter" und "Neu starten" */
    .actionForm {
        margin-top: 2em;
        display: none;
    }
    .actionForm.visible { display: block; }

    .actionBtn {
        font-family: inherit;
        font-size: 1rem;
        padding: 10px 30px;
        border: 1px solid #1a1a1a;
        background: #1a1a1a;
        color: #ffffff;
        cursor: pointer;
        border-radius: 3px;
    }
    .actionBtn:hover {
        opacity: 0.85;
    }

    /* "Neu starten" und "Zur Startseite" nebeneinander (umbrechen auf dem Handy) */
    .actionRow {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
    }

    /* Link, der wie ein Button aussieht (helle Variante) */
    .linkBtn {
        display: inline-block;
        text-decoration: none;
        line-height: normal;
        background: #ffffff;
        color: #1a1a1a;
    }
    .linkBtn:hover {
        background: #1a1a1a;
        color: #ffffff;
        opacity: 1;
    }

    /* Kleiner Hinweis unter dem "Weiter"-Button, dass auch eine
       Tastendruck genügt (nicht bei "Neu starten" - dort bewusst nur
       Klick, siehe JavaScript). */
    .keyHint {
        margin-top: 0.7em;
        font-size: 0.8rem;
        color: #999999;
        letter-spacing: 0.02em;
    }
</style>
<link rel="stylesheet" href="../../../resources/nav/physite-nav.css?v=5" data-physite-nav-css>
<script src="../../../resources/nav/physite-nav.js?v=5" defer data-physite-nav></script>
</head>
<body>
<nav class="physite-nav" aria-label="Physite"></nav>


<div id="page">

    <!-- Hier fügt JavaScript die Absätze der aktuellen Station nacheinander ein -->
    <div id="story"></div>

    <!-- Hinweis, der erscheint, sobald ein Absatz fertig geschrieben ist -->
    <div id="continueHint">– beliebige Taste drücken oder klicken, um fortzufahren –</div>

    <!-- Rätsel-Bereich: Frage + zwei Antwort-Buttons (Text wird per JS gesetzt) -->
    <div id="puzzleArea">
        <div id="puzzleQuestion"></div>
        <div class="answerButtons">
            <button type="button" class="answerBtn" id="answerBtn0"></button>
            <button type="button" class="answerBtn" id="answerBtn1"></button>
        </div>
    </div>

    <!-- Formular: gewählte Antwort abschicken und zur nächsten Station -->
    <form class="actionForm" id="answerForm" method="post">
        <input type="hidden" name="action" value="answer">
        <input type="hidden" name="value" id="answerValue" value="">
        <button type="submit" class="actionBtn">Weiter</button>
        <div class="keyHint">– oder beliebige Taste drücken bzw. auf den Text tippen –</div>
    </form>

    <!-- Formular: Weiter ohne Rätsel (z.B. nach Station 1B) -->
    <form class="actionForm" id="advanceForm" method="post">
        <input type="hidden" name="action" value="advance">
        <button type="submit" class="actionBtn">Weiter</button>
        <div class="keyHint">– oder beliebige Taste drücken bzw. auf den Text tippen –</div>
    </form>

    <!-- Formular: Geschichte neu starten (nach einem Ende) -->
    <form class="actionForm" id="restartForm" method="post">
        <input type="hidden" name="action" value="restart">
        <div class="actionRow">
            <button type="submit" class="actionBtn">Neu starten</button>
            <a class="actionBtn linkBtn" href="raetselgeschichte.html">Zur Startseite</a>
        </div>
    </form>

</div>

<script>

// Von PHP übergebene Daten der aktuell angezeigten Station.
const stationData = <?php echo $jsDataJson; ?>;

// Geschwindigkeit der Schreibmaschinen-Animation (ms pro Zeichen).
const TYPE_SPEED_MS = 22;

let paragraphIndex = 0;     // Index des als nächstes zu zeigenden Absatzes
let isTyping = false;       // true, während gerade Buchstaben getippt werden
let waitingForKey = false;  // true, wenn ein Tastendruck/Klick den nächsten Schritt auslöst
let selectedAnswer = null;  // gewählte Antwort, bevor "Weiter" geklickt wurde
let pendingForm = null;     // Formular, das per Tastendruck/Klick abgeschickt werden darf,
                             // sobald ein "Weiter"-Button sichtbar ist (answerForm/advanceForm).
                             // "Neu starten" ist bewusst NICHT enthalten, damit die
                             // Geschichte am Ende nicht versehentlich neu gestartet wird.


const storyEl          = document.getElementById('story');
const continueHintEl   = document.getElementById('continueHint');
const puzzleAreaEl     = document.getElementById('puzzleArea');
const puzzleQuestionEl = document.getElementById('puzzleQuestion');
const answerBtn0El     = document.getElementById('answerBtn0');
const answerBtn1El     = document.getElementById('answerBtn1');
const answerButtons    = document.querySelectorAll('.answerBtn');
const answerFormEl     = document.getElementById('answerForm');
const answerValueEl    = document.getElementById('answerValue');
const advanceFormEl    = document.getElementById('advanceForm');
const restartFormEl    = document.getElementById('restartForm');

/**
 * Schreibt einen Text Buchstabe für Buchstabe in ein neues <p>-Element
 * innerhalb von #story. Ruft anschließend callback() auf.
 */
function typeParagraph(text, callback) {
    isTyping = true;
    waitingForKey = false;
    continueHintEl.classList.remove('visible');

    const p = document.createElement('p');
    const textSpan = document.createElement('span');
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'cursor';
    p.appendChild(textSpan);
    p.appendChild(cursorSpan);
    storyEl.appendChild(p);

    const chars = Array.from(text); // zerlegt korrekt nach Zeichen (auch 𝐽𝑚𝑎𝑥 u.ä.)
    let i = 0;
    const interval = setInterval(() => {
        textSpan.textContent += (chars[i] || '');
        i++;
        // Während des Tippens automatisch nach unten mitscrollen.
        window.scrollTo(0, document.body.scrollHeight);

        if (i >= chars.length) {
            clearInterval(interval);
            cursorSpan.remove(); // blinkenden Cursor nach Abschluss entfernen
            isTyping = false;
            if (callback) callback();
        }
    }, TYPE_SPEED_MS);
}

/**
 * Scrollt sanft ans Seitenende, damit Rätsel und Buttons (auch auf dem
 * Handy) immer im sichtbaren Bereich liegen.
 */
function scrollToBottom() {
    requestAnimationFrame(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    });
}

/**
 * Zeigt den nächsten Absatz an, sofern noch einer übrig ist.
 */
function showNextParagraphOrContinue() {
    if (paragraphIndex < stationData.paragraphs.length) {
        const text = stationData.paragraphs[paragraphIndex];
        paragraphIndex++;
        typeParagraph(text, onParagraphFinished);
    }
}

/**
 * Wird aufgerufen, sobald ein Absatz fertig getippt wurde.
 * Entscheidet, was als Nächstes passiert.
 */
function onParagraphFinished() {
    if (paragraphIndex < stationData.paragraphs.length) {
        // Es gibt noch einen weiteren Absatz -> auf Tastendruck warten.
        waitingForKey = true;
        continueHintEl.classList.add('visible');
        return;
    }

    // Alle Absätze dieser Station wurden vollständig gezeigt.
    if (stationData.hasPuzzle) {
        // Auf Tastendruck warten, dann das Rätsel einblenden.
        waitingForKey = true;
        continueHintEl.classList.add('visible');
    } else if (stationData.isEnding) {
        // Ende der Geschichte erreicht -> "Neu starten"-Button einblenden.
        // Bewusst OHNE pendingForm, damit ein Tastendruck am Ende die
        // Geschichte nicht versehentlich neu startet - hier muss aktiv
        // geklickt werden.
        restartFormEl.classList.add('visible');
        scrollToBottom();
    } else {
        // Station ohne Rätsel, aber kein Ende (z.B. Station 1B)
        // -> "Weiter"-Button einblenden UND per Tastendruck/Klick erlauben.
        advanceFormEl.classList.add('visible');
        pendingForm = advanceFormEl;
        scrollToBottom();
    }
}

/**
 * Blendet den Rätsel-Bereich (Frage + zwei Antwort-Buttons) ein.
 * Die Texte der Buttons kommen aus stationData.answers - die
 * Reihenfolge wurde bereits serverseitig zufällig gemischt, damit die
 * Position der Buttons nichts über die richtige Antwort verrät.
 */
function showPuzzle() {
    waitingForKey = false;
    continueHintEl.classList.remove('visible');
    puzzleQuestionEl.textContent = stationData.question;
    answerBtn0El.textContent = stationData.answers[0];
    answerBtn1El.textContent = stationData.answers[1];
    puzzleAreaEl.classList.add('visible');
    scrollToBottom();
}

/**
 * Ein zentraler Schritt "weiter", ausgelöst durch Taste oder Klick.
 */
function handleAdvanceInput() {
    waitingForKey = false;
    if (paragraphIndex < stationData.paragraphs.length) {
        showNextParagraphOrContinue();
    } else if (stationData.hasPuzzle) {
        showPuzzle();
    }
}

/**
 * Schickt das aktuell wartende Formular (answerForm oder advanceForm) ab,
 * so als hätte man auf "Weiter" geklickt. Wird durch Taste ODER Klick
 * ausgelöst.
 */
function submitPendingForm() {
    if (!pendingForm) {
        return;
    }
    const form = pendingForm;
    pendingForm = null; // verhindert Mehrfach-Absenden bei schnellen Eingaben
    form.submit();
}

// Tastendruck: reagiert in zwei Situationen -
//   1. wir warten auf einen Tastendruck, um den nächsten Absatz/das
//      Rätsel zu zeigen (waitingForKey), ODER
//   2. ein "Weiter"-Formular ist sichtbar und wartet darauf, abgeschickt
//      zu werden (pendingForm) - so kommt man auch per Tastendruck zur
//      nächsten Station, nicht nur über den Weiter-Button.
// Während gerade getippt wird (isTyping), wird JEDE Eingabe ignoriert,
// damit der Spieler niemals versehentlich etwas überspringen kann.
document.addEventListener('keydown', (e) => {
    if (isTyping) {
        return; // Eingabe wird bewusst ignoriert
    }
    if (waitingForKey) {
        e.preventDefault();
        handleAdvanceInput();
        return;
    }
    if (pendingForm) {
        e.preventDefault();
        submitPendingForm();
    }
});

// Klick auf den Textbereich wirkt wie ein Tastendruck (praktisch für
// Touch-Geräte). Klicks auf Buttons/Formulare lösen dies NICHT doppelt
// aus, da diese ihr eigenes Verhalten (Button-Klick / natives Absenden)
// bereits haben.
document.getElementById('page').addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.closest('form')) {
        return;
    }
    if (isTyping) {
        return;
    }
    if (waitingForKey) {
        handleAdvanceInput();
        return;
    }
    if (pendingForm) {
        submitPendingForm();
    }
});

answerButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (selectedAnswer !== null) {
            return; // es wurde bereits geantwortet
        }
        // Der Wert ("Richtig"/"Falsch") wird direkt aus dem sichtbaren
        // Button-Text gelesen - es gibt bewusst kein zusätzliches
        // Attribut im HTML, das diese Zuordnung offenlegen könnte.
        selectedAnswer = btn.textContent.trim();

        // Alle Rätsel-Buttons deaktivieren, gewählten Button hervorheben.
        answerButtons.forEach((b) => {
            b.disabled = true;
            if (b === btn) {
                b.classList.add('selected');
            }
        });

        // "Weiter"-Formular mit der gewählten Antwort vorbereiten, zeigen
        // und per Tastendruck/Klick abschickbar machen.
        answerValueEl.value = selectedAnswer;
        answerFormEl.classList.add('visible');
        pendingForm = answerFormEl;
        scrollToBottom();
    });
});

showNextParagraphOrContinue();
</script>

</body>
</html>
