FROM node:20

# Définir le dossier de travail
WORKDIR /app

# Copier uniquement les fichiers de dépendances
COPY package.json yarn.lock ./

# Installer les dépendances (cache Docker)
RUN yarn install --frozen-lockfile

# Copier le reste du projet
COPY . .

# Exposer le port de dev
EXPOSE 3000

# Commande par défaut
CMD ["yarn", "dev"]
