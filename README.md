# Site web GRM Logistics (grmlogistics.fr), électricité générale

Site statique (HTML, CSS, JavaScript), sans serveur ni base de données, prévu pour être hébergé gratuitement sur **Cloudflare Pages**.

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

## Mise en ligne sur Cloudflare Pages

1. Se connecter sur https://dash.cloudflare.com (créer un compte gratuit si besoin).
2. Menu **Workers & Pages** > **Create** > onglet **Pages** > **Connect to Git**.
3. Autoriser GitHub et choisir le dépôt `grmlogistics-site`.
4. Réglages du build :
   - Framework preset : **None**
   - Build command : *(laisser vide)*
   - Build output directory : `/`
5. **Save and Deploy**. Le site est en ligne sur une adresse `grmlogistics-site.pages.dev`.
6. Dans le projet Pages : **Custom domains** > **Set up a custom domain** > saisir `grmlogistics.fr`, puis recommencer avec `www.grmlogistics.fr`.
   - Si le domaine est chez Cloudflare (Registrar ou DNS), les enregistrements sont créés automatiquement.
   - Si le domaine est chez OVH ou Gandi, le plus simple est d'ajouter le domaine à Cloudflare (**Add a site**, offre Free) et de remplacer les serveurs DNS chez OVH/Gandi par ceux indiqués par Cloudflare.
7. Le certificat HTTPS est fourni automatiquement en quelques minutes.

Ensuite, chaque modification envoyée sur la branche `main` du dépôt met le site à jour automatiquement.

## Email professionnel

Avec le domaine sur Cloudflare : **Email** > **Email Routing** pour rediriger `contact@grmlogistics.fr` vers une boîte existante (gratuit). Pour une vraie boîte d'envoi, Zoho Mail ou Google Workspace.
