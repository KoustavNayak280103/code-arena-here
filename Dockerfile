FROM node:20-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    g++ \
    openjdk-17-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY frontend/package*.json ./frontend/
RUN cd frontend && npm install

COPY frontend ./frontend
RUN cd frontend && npm run build

COPY backend/package*.json ./backend/
RUN cd backend && npm install --omit=dev

COPY backend ./backend

WORKDIR /app/backend
ENV NODE_ENV=production
EXPOSE 3001

CMD ["node", "server.js"]
