# 📦 Installation et Démarrage du Projet

Ce document décrit les étapes nécessaires pour installer, configurer et lancer ce projet localement.  
Le projet utilise **Next.js 16**, **React 19**, **TypeScript**, **TailwindCSS**, ainsi que plusieurs composants **Radix UI**.

---

# ⚙️ Prérequis
Avant de commencer, vous devez avoir installé :

- **Node.js ≥ 18.17**
- **npm ≥ 9**

Pour vérifier vos versions :
```
node -v
npm -v
```

---

# 📁 Installation des dépendances
Certaines dépendances tierces ne sont pas encore compatibles avec React 19.  
Pour cette raison, l’installation nécessite l’option :
```
npm install --legacy-peer-deps
```
Cela permet une résolution correcte des dépendances tout en gardant React 19.

---

# ▶️ Démarrage du serveur de développement
Pour lancer le projet en mode développement :
```
npm run dev
```
Le serveur démarrera sur :  
**http://localhost:3000**

---

# 🏗️ Build pour la production
Pour compiler le projet en version optimisée :
```
npm run build
```
Cela génère un dossier `.next` contenant la version prête à déployer.

---

# 🚀 Lancer la version production
Après avoir construit le projet, exécutez :
```
npm start
```
Cela lance votre application dans l’environnement de production.

---

# 🔐 Configuration des variables d’environnement
L’application utilise un fichier **.env.local** pour stocker les informations sensibles nécessaires à l’envoi d’emails.

## 📌 Création du fichier `.env.local`
À la racine du projet, créez un fichier nommé :
```
.env.local
```
Ajoutez les variables suivantes :
```
# Compte Gmail utilisé pour envoyer les emails
GMAIL_USER=votre.email@gmail.com

# Mot de passe d'application généré depuis Google
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx

# Email ENI où les messages seront envoyés
ENI_EMAIL=contact@eni.mg
```
Assurez-vous que ce fichier est ignoré dans le `.gitignore` :
```
.env.local
```

## 🔑 Génération du mot de passe d’application Gmail
1. Accédez à https://myaccount.google.com  
2. Ouvrez l’onglet **Sécurité**  
3. Activez la **Vérification en deux étapes**  
4. Cliquez sur **Mots de passe des applications**  
5. Sélectionnez "Mail" puis générez un mot de passe  
6. Collez-le dans la variable `GMAIL_APP_PASSWORD`

## 💻 Utilisation dans le code
Next.js charge automatiquement les variables. Elles sont accessibles via :
```
process.env.GMAIL_USER
process.env.GMAIL_APP_PASSWORD
process.env.ENI_EMAIL
```

## 🌍 Déploiement en production
Sur **Vercel**, **Netlify**, **Render**, etc. :  
Ajoutez les variables manuellement dans *Environment Variables* :
```
GMAIL_USER
GMAIL_APP_PASSWORD
ENI_EMAIL
```
📌 *Important : aucun fichier `.env.local` n’est utilisé en production.*

---

# 🎨 Configuration Tailwind CSS
Le projet inclut **TailwindCSS 4** et **PostCSS**.  
Les directives doivent être présentes dans votre fichier CSS global :
```
@tailwind base;
@tailwind components;
@tailwind utilities;
```
Assurez-vous que les fichiers suivants existent et sont correctement configurés :
- `tailwind.config.js`
- `postcss.config.js`

---

# 📂 Scripts disponibles
| Script | Commande | Description |
|--------|-----------|-------------|
| Développement | `npm run dev` | Lance le serveur local |
| Production | `npm run build` | Génère un build optimisé |
| Serveur production | `npm start` | Démarre le build |
| Linter | `npm run lint` | Analyse la qualité du code |

---

# 🧩 Stack technique utilisée
- Next.js 16
- React 19
- TypeScript
- TailwindCSS 4
- Radix UI Components
- Zod
- React Hook Form
- Recharts
- Embla Carousel
- Lucide React Icons
