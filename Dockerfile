FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
COPY server/package*.json ./server/
COPY src/package*.json ./src/

RUN npm ci --prefix server
RUN npm install --prefix src

COPY server ./server
COPY src ./src

RUN npm run build --prefix src

FROM node:20-alpine AS production

ENV NODE_ENV=production
WORKDIR /app

COPY --from=build /app/server ./server
COPY --from=build /app/server/node_modules ./server/node_modules
COPY --from=build /app/src/build ./src/build

EXPOSE 5000

CMD ["node", "server/index.js"]
