# Architecture

Les9 reprend la stack et la forme du squelette de [gazetlocal#1](https://github.com/lo1970/gazetlocal/pull/1), branche `cursor/squelette-monorepo-7589`, commit `fbbf3e14`. Cette pull request n'est pas sur `main`. Rien ici n'est déployé.

## Stack reprise

Un seul langage, TypeScript, relie les trois faces. Les types vivent dans `@les9/domain`. Les textes d'interface vivent dans `@les9/i18n`.

**Web — Next.js 16 (React), export statique.** `output: 'export'`, barres finales, images non optimisées. Une URL par langue (`/fr`, `/nl`), pas de script tiers. En production, Apache renvoie `/` vers `/fr/`. Next.js partage React avec le mobile. Le formulaire d'adhésion est un script PHP 8 (`apps/web/public/api/adherer.php`), pas l'API Hono.

**Mobile — Expo SDK 58 (React Native).** Une seule base vise iOS et Android. Elle importe les mêmes types et les mêmes catalogues. Le squelette exporte un bundle web pour prouver que l'application se construit, sans certificat ni store.

**API — Hono sur Node.js 22.** Petit serveur TypeScript du squelette (gazettes), testé sans base et sans compte cloud. Le site public ne l'appelle pas. Le dépôt vide (`EmptyGazetteStore`) tient la place du stockage.

**Monorepo — pnpm 10.** Web, mobile, API et paquets partagés, avec une CI unique : format, lint, types, tests, build.

**PostgreSQL, hébergé dans l'Union européenne, est prévu et n'est pas branché.** Aucune chaîne de connexion, aucun mot de passe, aucun client de base dans le dépôt.

## Forme du contenu

Le modèle vient du squelette gazetlocal. Le dépôt Les9 ne le remplit pas.

```text
Gazette
  id, slug, name
  identity.primaryColor
  defaultLocale, locales (fr, nl)

NewsItem / Announcement
  gazetteId, slug
  title, body : { fr, nl, en? }
  publishedAt
```

## API

| Méthode et chemin                      | Comportement actuel                  |
| -------------------------------------- | ------------------------------------ |
| `GET /health`                          | `{ "status": "ok" }`                 |
| `GET /v1/gazettes`                     | `{ "gazettes": [] }`                 |
| `GET /v1/gazettes/:slug`               | 404 tant que la gazette n'existe pas |
| `GET /v1/gazettes/:slug/news`          | idem                                 |
| `GET /v1/gazettes/:slug/announcements` | idem                                 |

`Accept-Language` choisit le français ou le néerlandais pour les messages d'erreur. L'anglais, ou l'absence d'en-tête, retombe sur le français. Les réponses portent `Content-Language` et `Cache-Control: no-store`.

Le CORS n'est pas ouvert.

## Internationalisation

- Catalogues complets : français et néerlandais.
- Catalogue partiel : anglais, présent, non routé.
- En production, `.htaccess` redirige `/` vers `/fr/`. En local, ouvrir `/fr/`.
- L'application mobile bascule la langue dans l'écran, sur les mêmes clés.
- Aucune police distante : la pile système évite un appel vers un tiers.

## Données

- Pas de compte, pas de profil, pas de géolocalisation. Le formulaire d'adhésion écrit un fichier hors docroot (voir `deploy/README-deploy.md`). Aucun e-mail n'est envoyé.
- Pas d'analytics tiers, pas de cookie non essentiel, pas de bannière. La télémétrie Next.js et Expo est désactivée dans la CI.
- Rien n'est déployé. Le nom de l'hébergeur n'est pas dans le dépôt. Mettre en ligne exige l'accord de Lo.
- Pas de secret. `config.php` n'est pas versionné. Pas de `.env`. Pas de clé. Pas de mot de passe.
- Les pages publiques sont indexables, avec canonique `https://les9.laurentjans.be`. L'alias `/privacy/` reste en `noindex`.
- L'API Hono n'écrit que le port d'écoute. Elle ne journalise pas les en-têtes d'un visiteur.

## Spécifique à Les9

- Dépôt public `lo1970/les9`. Noms `@les9/*`.
- Les textes du mouvement sont le dossier fondateur, copié dans `content/fr/dossier-fondateur.md`, sans réécriture. Le site les affiche en français. Le néerlandais a la navigation, pas encore ces textes.
- Le modèle « gazette / actualité / annonce » est celui du squelette de référence. Que Les9 soit ce produit-là reste une question ouverte : [questions-pour-lo.md](questions-pour-lo.md).

## Écarts qui restent

- Le logo est le tracé de la marque choisie : LES au-dessus d'un 9 plein, dans un cercle au pinceau. Le JPEG de référence est dans `design/logo-choisi.jpg`. Une variante blanche sur noir est dans `logo-negatif`. Les icônes mobiles gardent le 9 dans le cercle.
- Les avatars validés sont les fichiers d'origine, copiés tels quels : `apps/web/public/avatar/avatar-face.jpg` et `apps/web/public/avatar/avatar-dos.jpg`. Pas de page à propos, donc ils ne sont pas affichés.
- gazetlocal est un dépôt privé. Les9 est public : la même absence de secret, avec cette contrainte en plus.
- Pas de licence, comme le squelette de référence.
- Pas d'identifiant de paquet iOS ou Android. Le squelette de référence n'en fixe pas non plus. Aucune signature.
- Dossiers natifs `ios/` et `android/` non versionnés.
- Pas de projet EAS, pas de compte Expo dans le dépôt.
- PostgreSQL non branché.

## Hors de ce dépôt

Aucun workflow ne déploie. Merger dans `main`, mettre le site en ligne, ou publier sur l'App Store ou le Play Store exige l'accord explicite de Lo.
