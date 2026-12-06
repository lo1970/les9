<?php

declare(strict_types=1);

/**
 * Adhésion Les9. PHP 8, sans Node.
 * TODO : aucun e-mail n'est envoyé.
 */

const GROUPS = [
    '1. Harmonisation fiscale & globalisation des revenus',
    '2. Pacte travail rémunéré & bouclier social',
    '3. Égalité stricte & neutralité publique',
    '4. Enseignement émancipateur',
    '5. Sécurité protectrice',
    '6. Santé accessible',
    '7. Pointe du progrès & écologie pragmatique',
];

const MESSAGES = [
    'fr' => [
        'first_name' => 'Le prénom est obligatoire.',
        'last_name' => 'Le nom est obligatoire.',
        'email' => "L'adresse e-mail n'est pas valable.",
        'phone' => 'Le téléphone mobile est obligatoire, au format international (+32 4xx xx xx xx).',
        'country' => 'Le pays est obligatoire.',
        'city' => 'La ville est trop longue.',
        'groups' => "Un groupe thématique indiqué n'est pas reconnu.",
        'national' => 'Le groupe national est trop long.',
        'charter' => 'La case sur les 10 principes de la Charte est obligatoire.',
        'gdpr' => "La case sur l'enregistrement des informations est obligatoire.",
        'rate' => 'Trop de demandes ont été envoyées. Réessayez plus tard.',
        'unavailable' => "Le formulaire n'est pas disponible pour le moment.",
        'success' => "L'adhésion est enregistrée. Aucun e-mail n'est envoyé pour le moment.",
        'fail' => "L'envoi n'a pas abouti.",
        'title' => 'Adhérer',
    ],
    'nl' => [
        'first_name' => 'De voornaam is verplicht.',
        'last_name' => 'De naam is verplicht.',
        'email' => 'Het e-mailadres is niet geldig.',
        'phone' => 'Het mobiele nummer is verplicht, in internationale vorm (+32 4xx xx xx xx).',
        'country' => 'Het land is verplicht.',
        'city' => 'De stad is te lang.',
        'groups' => 'Een opgegeven thematische groep wordt niet herkend.',
        'national' => 'De nationale groep is te lang.',
        'charter' => 'Het vak over de 10 beginselen van het Handvest is verplicht.',
        'gdpr' => 'Het vak over het bewaren van de gegevens is verplicht.',
        'rate' => 'Te veel aanvragen. Probeer het later opnieuw.',
        'unavailable' => 'Het formulier is momenteel niet beschikbaar.',
        'success' => 'De aansluiting is geregistreerd. Er wordt voorlopig geen e-mail verstuurd.',
        'fail' => 'Het versturen is niet gelukt.',
        'title' => 'Lid worden',
    ],
];

function wants_json(): bool
{
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    return is_string($accept) && str_contains($accept, 'application/json');
}

function locale_of(): string
{
    $locale = $_POST['locale'] ?? 'fr';
    return $locale === 'nl' ? 'nl' : 'fr';
}

function text_of(string $key): string
{
    return MESSAGES[locale_of()][$key] ?? MESSAGES['fr'][$key];
}

function respond(int $status, array $payload): never
{
    http_response_code($status);
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: no-store');
    header('Referrer-Policy: no-referrer');
    if (wants_json()) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        exit;
    }
    $locale = locale_of();
    $title = text_of('title');
    header('Content-Type: text/html; charset=utf-8');
    $body = '<!DOCTYPE html><html lang="' . $locale . '"><head><meta charset="utf-8"><title>'
        . htmlspecialchars($title, ENT_QUOTES, 'UTF-8')
        . '</title><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>';
    $body .= '<main>';
    if (($payload['ok'] ?? false) === true) {
        $body .= '<p>' . htmlspecialchars(text_of('success'), ENT_QUOTES, 'UTF-8') . '</p>';
    } else {
        $body .= '<p>' . htmlspecialchars(text_of('fail'), ENT_QUOTES, 'UTF-8') . '</p><ul>';
        foreach ($payload['errors'] ?? [] as $code) {
            if (!is_string($code)) {
                continue;
            }
            $body .= '<li>' . htmlspecialchars(text_of($code), ENT_QUOTES, 'UTF-8') . '</li>';
        }
        $body .= '</ul>';
    }
    $back = $locale === 'nl' ? '/nl/adherer/' : '/fr/adherer/';
    $body .= '<p><a href="' . $back . '">' . htmlspecialchars($title, ENT_QUOTES, 'UTF-8') . '</a></p></main></body></html>';
    echo $body;
    exit;
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    return trim($value);
}

function clean(string $value): string
{
    return str_replace(["\r", "\n"], ' ', $value);
}

/** Format international vers E.164. Exemple de forme : +32 4xx xx xx xx. */
function to_e164(string $raw): ?string
{
    $compact = preg_replace('/[\s().\-]/', '', trim($raw)) ?? '';
    if (str_starts_with($compact, '00')) {
        $compact = '+' . substr($compact, 2);
    }
    if (preg_match('/^\+[1-9]\d{7,14}$/', $compact) !== 1) {
        return null;
    }
    return $compact;
}

function docroot(): string
{
    $root = realpath(dirname(__DIR__));
    return $root === false ? dirname(__DIR__) : $root;
}

function inside_docroot(string $path): bool
{
    $root = rtrim(docroot(), '/');
    $cursor = $path;
    if (!is_dir($cursor)) {
        $cursor = dirname($cursor);
    }
    while (!is_dir($cursor) && dirname($cursor) !== $cursor) {
        $cursor = dirname($cursor);
    }
    $existing = realpath($cursor);
    if ($existing === false) {
        return false;
    }
    $existing = rtrim($existing, '/');
    return $existing === $root || str_starts_with($existing . '/', $root . '/');
}

function config_path(): string
{
    $fromEnv = getenv('LES9_CONFIG');
    if (is_string($fromEnv) && $fromEnv !== '') {
        return $fromEnv;
    }
    $outside = dirname(docroot()) . '/les9-prive/config.php';
    if (is_file($outside)) {
        return $outside;
    }
    $local = __DIR__ . '/config.php';
    if (is_file($local)) {
        return $local;
    }
    return $outside;
}

/** @return array{storage_file: string, rate_dir: string, rate_max: int, rate_window_seconds: int, salt: string} */
function load_config(): array
{
    $path = config_path();
    if (!is_file($path)) {
        respond(503, ['ok' => false, 'errors' => ['unavailable']]);
    }
    $config = require $path;
    if (!is_array($config)) {
        respond(503, ['ok' => false, 'errors' => ['unavailable']]);
    }
    $storage = $config['storage_file'] ?? '';
    $rateDir = $config['rate_dir'] ?? '';
    $salt = $config['salt'] ?? '';
    $max = $config['rate_max'] ?? 0;
    $window = $config['rate_window_seconds'] ?? 0;
    if (!is_string($storage) || !is_string($rateDir) || !is_string($salt) || $salt === '') {
        respond(503, ['ok' => false, 'errors' => ['unavailable']]);
    }
    if (inside_docroot($storage) || inside_docroot($rateDir)) {
        respond(503, ['ok' => false, 'errors' => ['unavailable']]);
    }
    return [
        'storage_file' => $storage,
        'rate_dir' => $rateDir,
        'rate_max' => is_int($max) ? $max : 8,
        'rate_window_seconds' => is_int($window) ? $window : 3600,
        'salt' => $salt,
    ];
}

function client_key(string $salt): string
{
    $address = $_SERVER['REMOTE_ADDR'] ?? '';
    if (!is_string($address) || $address === '') {
        $address = 'inconnu';
    }
    return hash('sha256', $salt . '|' . $address);
}

function limited(array $config): bool
{
    if (!is_dir($config['rate_dir']) && !mkdir($config['rate_dir'], 0700, true) && !is_dir($config['rate_dir'])) {
        respond(503, ['ok' => false, 'errors' => ['unavailable']]);
    }
    $file = $config['rate_dir'] . '/' . client_key($config['salt']);
    $handle = fopen($file, 'c+');
    if ($handle === false) {
        respond(503, ['ok' => false, 'errors' => ['unavailable']]);
    }
    try {
        if (!flock($handle, LOCK_EX)) {
            respond(503, ['ok' => false, 'errors' => ['unavailable']]);
        }
        $raw = stream_get_contents($handle);
        $stamps = [];
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $stamp) {
                    if (is_int($stamp)) {
                        $stamps[] = $stamp;
                    }
                }
            }
        }
        $now = time();
        $window = $config['rate_window_seconds'];
        $stamps = array_values(array_filter($stamps, static fn (int $stamp): bool => $stamp > $now - $window));
        if (count($stamps) >= $config['rate_max']) {
            return true;
        }
        $stamps[] = $now;
        rewind($handle);
        ftruncate($handle, 0);
        fwrite($handle, json_encode($stamps, JSON_THROW_ON_ERROR));
        return false;
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'errors' => ['unavailable']]);
}

$length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($length > 20000) {
    respond(413, ['ok' => false, 'errors' => ['unavailable']]);
}

if (field('site_web') !== '') {
    respond(200, ['ok' => true]);
}

$errors = [];
$first = clean(field('first_name'));
$last = clean(field('last_name'));
$email = clean(field('email'));
$phone = to_e164(field('phone'));
$country = clean(field('country'));
$city = clean(field('city'));
$national = clean(field('national'));

if ($first === '' || strlen($first) > 80) {
    $errors[] = 'first_name';
}
if ($last === '' || strlen($last) > 80) {
    $errors[] = 'last_name';
}
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false || strlen($email) > 200) {
    $errors[] = 'email';
}
if ($phone === null) {
    $errors[] = 'phone';
}
if ($country === '' || strlen($country) > 80) {
    $errors[] = 'country';
}
if (strlen($city) > 80) {
    $errors[] = 'city';
}
if (strlen($national) > 120) {
    $errors[] = 'national';
}

$groups = [];
$rawGroups = $_POST['groups'] ?? [];
if (!is_array($rawGroups)) {
    $errors[] = 'groups';
    $rawGroups = [];
}
foreach ($rawGroups as $group) {
    if (!is_string($group) || !in_array($group, GROUPS, true)) {
        $errors[] = 'groups';
        break;
    }
    $groups[$group] = $group;
}
if (field('charter') !== '1') {
    $errors[] = 'charter';
}
if (field('gdpr') !== '1') {
    $errors[] = 'gdpr';
}
if ($errors !== []) {
    respond(422, ['ok' => false, 'errors' => array_values(array_unique($errors))]);
}

$config = load_config();
if (limited($config)) {
    respond(429, ['ok' => false, 'errors' => ['rate']]);
}

$dir = dirname($config['storage_file']);
if (!is_dir($dir) && !mkdir($dir, 0700, true) && !is_dir($dir)) {
    respond(503, ['ok' => false, 'errors' => ['unavailable']]);
}
$record = [
    'at' => gmdate('c'),
    'locale' => locale_of(),
    'first_name' => $first,
    'last_name' => $last,
    'email' => $email,
    'phone' => $phone,
    'country' => $country,
    'city' => $city,
    'groups' => array_values($groups),
    'national' => $national,
    'charter' => true,
    'gdpr' => true,
];
$line = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR) . "\n";
$written = file_put_contents($config['storage_file'], $line, FILE_APPEND | LOCK_EX);
if ($written === false) {
    respond(503, ['ok' => false, 'errors' => ['unavailable']]);
}
@chmod($config['storage_file'], 0640);

respond(200, ['ok' => true]);
