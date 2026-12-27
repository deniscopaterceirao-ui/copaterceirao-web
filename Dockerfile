FROM node:20-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps
COPY . .
ARG REACT_APP_FIREBASE_API_KEY
ARG REACT_APP_FIREBASE_AUTH_DOMAIN
ARG REACT_APP_FIREBASE_PROJECT_ID
ARG REACT_APP_FIREBASE_STORAGE_BUCKET
ARG REACT_APP_FIREBASE_MESSAGE_SENDER_ID
ARG REACT_APP_FIREBASE_APP_ID
ARG REACT_APP_FIREBASE_MEASUREMENT_ID
ENV REACT_APP_API_HOST=
RUN npm run build

FROM node:20-bookworm-slim
ENV TZ=America/Sao_Paulo
WORKDIR /app
COPY docker/servir-web.mjs ./
COPY --from=build /app/build ./build
EXPOSE 3001
CMD ["node", "servir-web.mjs", "build", "3001", "3000"]
