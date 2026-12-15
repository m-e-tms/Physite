<?php
require_once __DIR__ . '/topic_icons.php';

function hub_card(string $href, string $title, string $slug = ''): void {
    $href = htmlspecialchars($href, ENT_QUOTES, 'UTF-8');
    $title = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
    $icon = $slug === '' ? '' : topic_icon_tag($slug, 'card-topic-icon');
    echo '<a class="card" href="' . $href . '"><div class="card-bg"></div><div class="card-orb"></div>'
        . $icon
        . '<div class="card-body"><p class="card-title">' . $title . '</p><span class="card-arrow">Öffnen →</span></div></a>';
}
