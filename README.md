# Coekipia exercice technique.

Filtrage avancé :
- Créer une fonction qui permet de filtrer un tableau d'objet grâce à une valeur qu'on lui fournit et d'effectuer un tri du tableau
- Le typage est strict je ne dois pas pouvoir chercher une propriété inexistante
- Utiliser n'importe quelles valeurs pour l'objet avec un minimum de 5 variables dans cet objet
- Appliquer 2 solutions possible avec deux langages de programmation différents (JAVA, NodeJS,...)
- Faire un front très basique qui utilise la fonction, attention le front est unique et doit fonctionner avec les deux solutions sans nécessiter de changement 

# Backend node

cd backend-node
npm install
npm run dev

# Backend java
cd backend-java
./mvnw spring-boot:run

# Frontend

cd frontend
npm install
npm run dev -- --port 4200 --strictPort


# CHOIX

Utilisation de générique typescript pour rendre la fonction isolé et indépendante de l'objet. Keyof pour garantir que les propriété de tri existe dans l'objet.

J'utilise pas GET avec des param dans l'url mais plutôt POST avec les param dans le corps de requête:

Problème: les param sont reçu en string, doivent être convertis. Urls long. Pas adapté au structure comlexe.
Avantage: sémantique http (get pour récupérer), url qu'on peux sauvegarder, partager, mettre en cache ou tester directement dans le navigateur.

Vue pour le front car très simple (et lisible) avec un seul fichier, un petit form et un traitement simple.