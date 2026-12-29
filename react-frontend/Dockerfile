FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Address of the backend as the browser sees it. Next.js builds it into the app.
# Empty means "the same address as the page", for use behind a reverse proxy (docker-compose.prod.yml).
ARG NEXT_PUBLIC_API_BASE=http://localhost:8000
ENV NEXT_PUBLIC_API_BASE=$NEXT_PUBLIC_API_BASE
RUN npm run build
CMD ["npm", "start"]
