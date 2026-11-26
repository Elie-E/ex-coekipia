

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

POST pour la recherche avec paramètre dans le corps de la requête plutôt que GET avec des param dans l'url