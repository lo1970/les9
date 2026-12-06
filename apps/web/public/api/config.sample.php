<?php

declare(strict_types=1);

/**
 * Copier ce fichier HORS du docroot, par exemple :
 *   ~/les9-prive/config.php
 * quand le site est dans ~/les9.laurentjans.be.
 *
 * Ne pas versionner config.php. Ne pas le laisser lisible en HTTP.
 * Le stockage doit rester à côté de ce fichier, donc hors docroot.
 *
 * TODO : aucun e-mail n'est envoyé.
 */
return [
    'storage_file' => __DIR__ . '/adhesions.jsonl',
    'rate_dir' => __DIR__ . '/rate',
    'rate_max' => 8,
    'rate_window_seconds' => 3600,
    'salt' => 'REMPLACER-PAR-UNE-LONGUE-CHAINE-ALEATOIRE',
];
