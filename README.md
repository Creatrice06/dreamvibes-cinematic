# DreamVibes Studio — Offre Restaurants

Page d’offre evergreen disponible sur `/restaurants` pour le **Sprint Teaser Cinématique — Restaurants**. Le projet utilise Next.js App Router, TypeScript et du CSS global sans bibliothèque UI externe.

## Prérequis

- Node.js 20.9 ou supérieur
- npm 10 ou supérieur

## Installation et lancement

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrez ensuite [http://localhost:3000/restaurants](http://localhost:3000/restaurants).

Commandes de vérification :

```bash
npm run lint
npm run typecheck
npm run build
```

## Médias de marque

Le logo officiel est attendu ici :

```text
public/brand/DreamVibes_Studio_Gold_on_Night.svg
```

La vidéo web et son poster sont attendus ici :

```text
public/videos/dreamvibes-restaurant-demo.mp4
public/videos/dreamvibes-restaurant-poster.jpg
```

Si la vidéo ne peut pas être chargée, le composant affiche automatiquement un placeholder accessible. La vidéo n’est pas lancée automatiquement et utilise `controls`, `preload="metadata"` et `playsInline`.

## Configuration de l’e-mail

Le formulaire envoie les demandes via l’API Resend. Copiez `.env.example` vers `.env.local`, puis configurez au minimum la clé :

```text
AUDIT_TO_EMAIL=bastien.dreamvibes@gmail.com
RESEND_API_KEY=re_...
AUDIT_FROM_EMAIL="DreamVibes Studio <audit@votre-domaine.fr>"
NEXT_PUBLIC_SITE_URL=https://votre-domaine.fr
```

`RESEND_API_KEY` est la seule variable obligatoire. Par défaut, les demandes sont envoyées à `bastien.dreamvibes@gmail.com` depuis l’adresse de test Resend. `AUDIT_TO_EMAIL`, `AUDIT_FROM_EMAIL` et `NEXT_PUBLIC_SITE_URL` permettent de remplacer ces valeurs sans modifier le code.

`AUDIT_FROM_EMAIL` doit utiliser un domaine vérifié dans Resend en production. Sans clé, le formulaire n’affiche jamais de faux succès : il indique que l’envoi reste à configurer et donne l’adresse e-mail de secours.

Le formulaire applique une validation client et serveur, limite la taille des requêtes, utilise un honeypot et un quota anti-abus en mémoire. Pour une production exposée, complétez ce garde-fou avec une règle Vercel Firewall ou un service de rate limiting distribué.

## Modifier le contenu

Les textes, bénéfices, étapes, livrables, audiences et questions fréquentes sont centralisés dans :

```text
src/content/restaurants.ts
```

## Déploiement GitHub et Vercel

1. Créez un dépôt GitHub privé ou public et poussez ce dossier sur une branche dédiée.
2. Dans Vercel, choisissez **Add New → Project**, puis importez le dépôt.
3. Vercel détecte automatiquement Next.js ; conservez la commande de build `npm run build`.
4. Ajoutez les quatre variables d’environnement dans **Project Settings → Environment Variables**. Séparez si possible les clés Preview et Production.
5. Déployez, puis vérifiez `/restaurants`, le formulaire, les pages légales et la lecture de la vidéo sur le domaine final.
6. Activez MFA/passkey sur GitHub, Vercel et Resend, puis activez la protection des branches et le secret scanning sur GitHub.

Les informations légales doivent être mises à jour si l’identité, l’adresse professionnelle, les prestataires ou les conditions de conservation changent.
