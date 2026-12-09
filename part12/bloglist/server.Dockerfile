FROM node:20-alpine AS client-build
WORKDIR /usr/src/client
COPY client/package.json client/package-lock.json ./
RUN npm ci
COPY client/ ./
RUN npm run build
FROM node:20-alpine
WORKDIR /usr/src/app
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev
COPY server/ ./
COPY --from=client-build /usr/src/client/dist ./dist
USER node
EXPOSE 3001
CMD ["node", "index.js"]
