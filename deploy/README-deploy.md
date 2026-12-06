# Mettre le site en ligne

Une seule option : pages statiques, formulaire en PHP 8. Pas de Node qui reste allumé. Rien dans ce dépôt ne déploie, ne merge, ni ne touche au DNS.

Le sous-domaine est `les9.laurentjans.be`. Le docroot est `~/les9.laurentjans.be`. Le nom de l’hébergeur n’est pas écrit ici.

## Construire

Depuis la racine du dépôt, avec Node.js 22 et pnpm 10 :

```bash
pnpm install --frozen-lockfile
pnpm --filter web build
```

Le résultat est `apps/web/out/`.

## Copier

Le certificat HTTPS du sous-domaine doit déjà être actif. Ensuite :

```bash
rsync -a --delete apps/web/out/ ~/les9.laurentjans.be/
```

`rsync --delete` efface dans le docroot tout ce qui n’est pas dans `out/`. La configuration et les adhésions ne doivent donc pas y être.

## Formulaire

Créer un dossier hors docroot, par exemple `~/les9-prive/`, et y copier la configuration :

```bash
mkdir -p ~/les9-prive
cp apps/web/public/api/config.sample.php ~/les9-prive/config.php
```

Remplacer le sel dans `config.php`. Le script `api/adherer.php` lit `~/les9-prive/config.php` (le dossier voisin du docroot). Les adhésions et le compteur de débit sont écrits à côté de ce fichier, en JSON lignes et en fichiers de compteur. Aucun e-mail n’est envoyé (TODO).

`.htaccess` force HTTPS, renvoie `/` vers `/fr/`, ajoute une barre finale, pose les en-têtes de sécurité, met en cache les assets, et interdit la lecture HTTP de `config.php`, `config.sample.php` et des fichiers de données.

Apache doit servir `index.html` (déjà indiqué dans `.htaccess`). PHP 8 exécute `api/adherer.php`.
