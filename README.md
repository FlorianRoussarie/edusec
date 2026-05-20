# AddictLess

AddictLess est une application web d'aide a l'arret des addictions. La premiere cible produit est le tabac, avec une architecture pensee pour ajouter d'autres addictions sans repartir de zero.

Cette version pose uniquement la base technique du projet.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- MySQL
- Architecture compatible self-hosted sur VPS Ubuntu avec Node.js, PM2 ou Docker, Nginx en reverse proxy et variables d'environnement

## Prerequis

- Node.js 20 LTS ou 22 LTS
- npm
- MySQL 8 ou MariaDB compatible

## Installation

```bash
npm install
```

Copier le fichier d'environnement d'exemple :

```bash
cp .env.example .env
```

Configurer la variable `DATABASE_URL` :

```bash
DATABASE_URL="mysql://addictless_user:password@127.0.0.1:3306/addictless"
AUTH_SECRET="change-me-with-a-random-32-byte-secret"
AUTH_COOKIE_NAME="addictless_session"
APP_URL="https://votre-domaine.tld"
```

Generer le client Prisma :

```bash
npm run prisma:generate
```

## Developpement

```bash
npm run dev
```

L'application demarre par defaut sur [http://localhost:3000](http://localhost:3000).

## Prisma

```bash
npm run prisma:validate
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:deploy
npm run db:push
npm run db:seed
npm run prisma:studio
```

En developpement, `prisma:migrate` cree une migration locale a partir de `prisma/schema.prisma`.

Sur un VPS Oracle Cloud, utiliser plutot `npm run prisma:deploy` apres avoir configure `DATABASE_URL` vers la base MySQL de production.

`npm run db:seed` insere un jeu de donnees de test realiste pour valider les parcours principaux.

Comptes de test crees par le seed :

```text
alice.martin@example.com / Password123!       role USER
mehdi.bernard@example.com / Password123!      role USER
clara.nguyen@example.com / Password123!       role PROFESSIONAL
admin@addictless.test / Password123!          role ADMIN
```

## Authentification

L'authentification utilise :

- un mot de passe hashe avec bcrypt
- un cookie de session HTTP-only signe avec `AUTH_SECRET`
- une redirection automatique par role apres connexion
- un middleware Next.js pour proteger `/dashboard`, `/pro/dashboard` et `/admin/dashboard`

En production sur VPS, definir un `AUTH_SECRET` long et aleatoire dans les variables d'environnement, activer HTTPS via Nginx, puis lancer les migrations avec :

```bash
npm run prisma:deploy
```

## Build production

```bash
npm run build
npm run start
```

`next.config.ts` active `output: "standalone"` pour faciliter un deploiement self-hosted sur VPS.

Exemple PM2 :

```bash
pm2 start npm --name addictless -- start
```

En production, Nginx pourra servir de reverse proxy vers le port Node.js, et MySQL restera configure via `DATABASE_URL`.

## Versioning

Les versions importantes seront poussees sur GitHub avec des messages explicites, par exemple :

```text
v0.1 - Base Next.js, TypeScript, Tailwind et Prisma
v0.2 - Authentification utilisateur
v0.3 - Parcours tabac initial
```
