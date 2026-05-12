FROM node:20-alpine

WORKDIR /app
RUN apk add --no-cache sqlite
COPY package.json ./
COPY server.js index.html styles.css script.js ./
COPY scripts ./scripts
COPY db ./db

ENV NODE_ENV=production
ENV SQLITE_PATH=sqlite3
ENV DATA_DIR=/app/data
EXPOSE 3000
VOLUME ["/app/data"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
