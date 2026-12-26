# Site web GRM Logistics (grmlogistics.fr), électricité générale

Site statique (HTML, CSS, JavaScript), sans serveur ni base de données, hébergé gratuitement sur **GitHub Pages**.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : prestations électriques, pour qui, engagements, qui sommes-nous, contact |
| `mentions-legales.html` | Mentions légales (obligatoires en France) |
| `404.html` | Page « introuvable » |
| `assets/style.css` | Styles (les couleurs se changent en haut du fichier) |
| `assets/main.js` | Menu mobile et formulaire de contact |
| `assets/logo.svg`, `assets/favicon.svg`, `assets/apple-touch-icon.png` | Logo (vectoriel) et icônes |

Tout ce qui doit être remplacé est marqué `À REMPLACER`, `À COMPLÉTER` ou entre crochets `[...]`.

Le formulaire de contact ouvre la messagerie du visiteur avec la demande pré-remplie vers `contact@grmlogistics.fr`, donc aucun serveur n'est nécessaire.

## Voir le site en local

Ouvrir `index.html` dans un navigateur.

## Mise en ligne : GitHub Pages + domaine chez Hostinger

Le site est servi par **GitHub Pages** (gratuit, mis à jour à chaque envoi sur `main`). Le domaine `grmlogistics.fr` et ses DNS restent chez **Hostinger**.

1. GitHub > dépôt `essoassih/new` > **Settings** > **Pages** :
   - Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`.
   - Custom domain : `grmlogistics.fr` > **Save** (le fichier `CNAME` du dépôt contient déjà ce nom).
2. Hostinger > **Domaines** > `grmlogistics.fr` > **DNS / Serveurs de noms** > **Enregistrements DNS** :
   - Supprimer l'enregistrement **A** `@` existant (page de parking Hostinger) et tout enregistrement **AAAA** `@`.
   - Ajouter 4 enregistrements **A**, nom `@`, TTL 3600 : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Remplacer l'enregistrement **CNAME** `www` par : nom `www`, cible `essoassih.github.io`.
   - Ne pas toucher aux enregistrements **MX**, **TXT** (SPF, DKIM) et aux CNAME `autodiscover` / `autoconfig` : ils servent à l'e-mail.
3. Attendre la propagation (de quelques minutes à quelques heures), puis dans **Settings** > **Pages** cocher **Enforce HTTPS**.

## Email professionnel

Boîte `contact@grmlogistics.fr` chez Hostinger (Hostinger Email). Hostinger crée lui-même les enregistrements MX, SPF et DKIM dans la même zone DNS, sans conflit avec ceux du site.
