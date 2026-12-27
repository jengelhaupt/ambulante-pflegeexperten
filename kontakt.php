<?php
// Versand des Kontaktformulars. Benötigt einen Webspace mit PHP (läuft nicht auf GitHub Pages).
$empfaenger = 'j.engelhaupt@icloud.com';
$absender   = 'info@ambulante-pflege-experten.de'; // muss zur Domain des Webspaces gehören

function zurueck($status) { header('Location: kontakt.html?status=' . $status, true, 303); exit; }
function feld($n) { $w = $_POST[$n] ?? ''; return is_string($w) ? trim($w) : ''; }
function zeile($n) { return str_replace(["\r", "\n"], ' ', feld($n)); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || feld('website') !== '') zurueck('fehler');

$vorname = zeile('vorname');
$name    = zeile('name');
$email   = zeile('email');
if ($vorname === '' || $name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || feld('datenschutz') !== 'ja') zurueck('fehler');

$text = "Vorname: $vorname\nName: $name\nE-Mail: $email\nTelefon: " . zeile('telefon')
      . "\nEinwilligung Datenschutz: ja, " . date('d.m.Y H:i') . "\n\nAnfrage:\n" . feld('anfrage') . "\n";

$grenze = 'b' . bin2hex(random_bytes(16));
$body = "--$grenze\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
      . chunk_split(base64_encode($text));

$erlaubt = ['application/pdf' => 'pdf', 'image/jpeg' => 'jpg', 'image/png' => 'png'];
$summe = 0;
foreach (($_FILES['dateien']['error'] ?? []) as $i => $fehler) {
    if ($fehler === UPLOAD_ERR_NO_FILE) continue;
    if ($fehler !== UPLOAD_ERR_OK) zurueck('fehler');
    $pfad = $_FILES['dateien']['tmp_name'][$i];
    $typ = (new finfo(FILEINFO_MIME_TYPE))->file($pfad);
    $summe += filesize($pfad);
    if (!isset($erlaubt[$typ]) || $summe > 5 * 1024 * 1024) zurueck('fehler');
    $dateiname = 'anhang-' . ($i + 1) . '.' . $erlaubt[$typ];
    $body .= "--$grenze\r\nContent-Type: $typ; name=\"$dateiname\"\r\nContent-Transfer-Encoding: base64\r\n"
           . "Content-Disposition: attachment; filename=\"$dateiname\"\r\n\r\n"
           . chunk_split(base64_encode(file_get_contents($pfad)));
}
$body .= "--$grenze--\r\n";

$kopf = ['From' => $absender, 'Reply-To' => $email, 'MIME-Version' => '1.0',
         'Content-Type' => "multipart/mixed; boundary=\"$grenze\""];
zurueck(mail($empfaenger, 'Anfrage ueber die Website', $body, $kopf) ? 'ok' : 'fehler');
