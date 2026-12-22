# Moky Cloud

Page statique servie par Cloudflare Workers. Aucun build, aucun framework.

## Lancer en local

    npm install
    npm run dev

## Mettre en ligne

    npm run deploy

Wrangler demande de se connecter au compte Cloudflare la première fois.
Le domaine s'ajoute ensuite dans le tableau de bord Cloudflare, sur le Worker `moky-cloud`.

## Où modifier quoi

- Textes et liens : `public/index.html`
- Couleurs : les variables en haut de `public/styles.css`
- Logo : `public/favicon.svg`, et le bloc `<svg class="logo">` dans `index.html` et `404.html`
- En-têtes de sécurité : `public/_headers`

Police : Gabarito (licence libre OFL), hébergée avec le site.
