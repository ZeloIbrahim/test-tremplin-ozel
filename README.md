# 📄 Test Technique - Développeur Web Tremplin

Projet réalisé dans le cadre du test technique pour l'agence **Majordhom**. L'objectif était d'intégrer une maquette complexe de formulaire immobilier et de mettre en place une gestion de données avec Next.js et un docker

---

## 👤 À propos de moi
- **Nom / Prénom :** OZEL IBRAHIM
- **Niveau d’étude :** BAC +4 (Master 2 )
- **Formation en cours :** POLYTECH MARSEILLE Informatique ( Campus Luminy)
- **Durée de stage souhaitée :** 2 MOIS 
- **Liens :** - [GitHub](https://github.com/ZeloIbrahim)

---

## 📸 Screenshots
Voici le rendu final du formulaire intégré (Version Immersive) :

![Aperçu du formulaire](./public/formulaire2.png)
![Aperçu du formulaire](./public/formulaire.png)

---

## 🛠 Stack technique & choix

- **Next.js 15 (App Router) :** Framework utilisé pour sa robustesse et sa gestion simplifiée des routes API.
- **Tailwind CSS :** Pour une intégration "Pixel Perfect" et la gestion du responsive en un temps record.
- **Prisma & SQLite :** le docker-compose.yaml ne fonctionnait pas trop, donc j'ai utilisé Prisma pour eviter de perdre mon temps.
- **Lucide React / Heroicons :** Pour les icônes de suppression dans la gestion des disponibilités.

---

## 🚀 Lancement du projet

1. **Installation :**
   Utilisez la commande git clone suivie de l'URL de votre dépôt, puis entrez dans le dossier :

   git clone https://github.com/ZeloIbrahim/test-tremplin-ozel

2. **Installer les dépendances:**
    Cette commande installera tous les packages nécessaires (Next.js, Tailwind, Prisma, etc.) :
    
    npm install

3. **Configurer la base de données (Prisma & SQLite):**
    Générez le client Prisma et synchronisez le schéma avec la base de données SQLite locale :

    npx prisma generate
    npx prisma migrate dev --name init

4. **Lancer le serveur de développement:**
    Démarrez le serveur local :

    npm run dev

L'application sera accessible sur : http://localhost:3000

##  ? Question ?

- **Q1; Avez-vous trouvé l’exercice facile ou difficile ? Qu’est-ce qui vous a posé problème ?:**  L'exercice n'est pas si difficile qu'on pense l'etre mais, j'ai eu un petit probleme avec le docker donc impossible de faire un lien avec le BDD ducoup j'ai pu anticipé pour utiliser un autre moyen pour communiqué le serveur (d'ou le prisma qui entre le jeu)

- **Q2;  Avez-vous appris de nouveaux outils pour répondre à l’exercice ? Si oui, lesquels ?:** Oui , j'avais peu de connaissance avec React , grâce à cette exercice j'ai pu developper mes connaissances et m'ameliorer

- **Q3; Quelle est la place du développement web dans votre cursus de formation ? :**
Chaque semestre nous avons pu réaliser des projets pour développer des sites en utilisant html,css,javascript et cette année nous n'avons pas pu apprendre les frameworks 

- **Q4; Avez-vous utilisé un LLM ? Si oui, comment intégrez vous les LLM à chaque étape de votre workflow ?**  Oui, j'ai utilisé un LLM (comme Gemini ou ChatGPT) durant ce test. Voici comment je l'intègre intelligemment à chaque étape de mon travail :
1 . Analyse et Planification
2 . Accélération de l'Intégration UI
3 . Debugging et Résolution de Conflits
4 . Revue de Code et Documentation

Je demande souvent au LLM de relire mon code pour vérifier s'il existe une syntaxe plus moderne