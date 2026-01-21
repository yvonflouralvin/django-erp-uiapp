# =========================
# 1️⃣ Build stage
# =========================
FROM node:20-alpine AS builder

WORKDIR /app

# Copier uniquement les fichiers nécessaires au build
COPY ui-app/package.json ui-app/yarn.lock ./

# Installer les dépendances
RUN yarn install --frozen-lockfile

# Copier le reste du code
COPY ui-app/ ./

# Variables d’environnement build (si besoin)
ARG NODE_ENV=production
ENV NODE_ENV=production

# Build du frontend
RUN yarn build


# =========================
# 2️⃣ Runtime stage
# =========================
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

# Copier uniquement le build final et les deps nécessaires
COPY --from=builder /app/package.json /app/yarn.lock ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# Si Next.js avec server custom ou standalone
# COPY --from=builder /app/.next/standalone ./
# COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

CMD ["yarn", "start"]
