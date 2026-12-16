FROM node:22-alpine

WORKDIR /app

# Sem dependências externas: o servidor usa apenas módulos nativos do Node.
COPY package.json ./
COPY server ./server
COPY public ./public

ENV PORT=8080 HOST=0.0.0.0 DATA_DIR=/app/data
VOLUME /app/data
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
  CMD wget -qO- http://127.0.0.1:8080/api/health >/dev/null || exit 1

CMD ["node", "server/index.mjs"]
