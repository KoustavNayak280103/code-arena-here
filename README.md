# ⚡ Code Arena

A self-hosted coding challenge platform — problem statements, a Monaco code editor, multi-language execution, and automated test-case grading. No login required.

```
coding-platform/
├── backend/               ← Express API + code executor
│   ├── server.js
│   ├── executor.js
│   ├── package.json
│   └── data/
│       └── problems.js    ← All problems + test cases
└── frontend/              ← React + Vite + Monaco Editor
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── App.jsx
        ├── App.css
        └── components/
            ├── Header.jsx
            ├── ProblemList.jsx
            ├── ProblemView.jsx
            ├── CodeEditor.jsx
            └── ResultPanel.jsx
```

---

## Features

| Feature | Detail |
|---|---|
| 9 Problems | 3 Easy · 3 Medium · 3 Hard |
| 4 Languages | Python 3 · JavaScript (Node.js) · C++ 17 · Java |
| Live Execution | Code runs on your server, stdout compared to expected output |
| Run vs Submit | **Run** checks visible test cases; **Submit** checks all (including hidden) |
| Monaco Editor | VS Code's editor — syntax highlighting, bracket matching, ligatures |
| No Auth | Fully stateless — no login, no database |

---

## Prerequisites

Make sure the following are installed on the machine that will run the **backend**:

| Tool | Check | Install |
|---|---|---|
| Node.js ≥ 18 | `node -v` | https://nodejs.org |
| Python 3 | `python3 --version` | https://python.org |
| g++ (C++) | `g++ --version` | `sudo apt install g++` / Xcode CLT |
| Java JDK ≥ 17 | `java -version` | https://adoptium.net |

> **Note:** You only need the runtimes for the languages you want to support. The platform will return an error for languages whose runtime is missing.

---

## Local Development (two terminals)

### 1 — Backend

```bash
cd coding-platform/backend
npm install
node server.js
# Server starts on http://localhost:3001
```

For auto-restart on file changes:
```bash
npm run dev   # uses nodemon
```

### 2 — Frontend

```bash
cd coding-platform/frontend
npm install
npm run dev
# App opens at http://localhost:5173
```

The Vite dev server proxies `/api/*` → `localhost:3001` automatically (configured in `vite.config.js`).

Open `http://localhost:5173` in your browser. ✅

---

## Production Build (single server)

Build the React app, then let Express serve it:

```bash
# 1. Build frontend
cd coding-platform/frontend
npm install
npm run build          # outputs to frontend/dist/

# 2. Start backend in production mode
cd ../backend
npm install
NODE_ENV=production node server.js
```

Everything is now served from `http://localhost:3001`.

---

## Deploy to a Linux VPS (Ubuntu / Debian)

### Step 1 — Install system dependencies

```bash
sudo apt update && sudo apt upgrade -y

# Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Build tools + C++
sudo apt install -y build-essential g++

# Python 3
sudo apt install -y python3

# Java JDK 17
sudo apt install -y openjdk-17-jdk

# Verify
node -v && python3 --version && g++ --version && java -version
```

### Step 2 — Upload the project

```bash
# From your local machine:
scp -r coding-platform/ user@YOUR_SERVER_IP:/home/user/

# Or clone from git:
git clone https://github.com/your-repo/coding-platform.git
```

### Step 3 — Build and start

```bash
cd ~/coding-platform/frontend
npm install
npm run build

cd ~/coding-platform/backend
npm install
NODE_ENV=production node server.js
```

The app is now live at `http://YOUR_SERVER_IP:3001`.

### Step 4 — Keep it running with PM2

```bash
npm install -g pm2

cd ~/coding-platform/backend
NODE_ENV=production pm2 start server.js --name code-arena

pm2 save
pm2 startup   # follow the printed command to run on reboot
```

### Step 5 — Nginx reverse proxy (optional, port 80/443)

```bash
sudo apt install -y nginx

sudo tee /etc/nginx/sites-available/code-arena << 'EOF'
server {
    listen 80;
    server_name yourdomain.com;   # or your IP

    location / {
        proxy_pass         http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade $http_upgrade;
        proxy_set_header   Connection 'upgrade';
        proxy_set_header   Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

sudo ln -s /etc/nginx/sites-available/code-arena /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

For HTTPS (free):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## Deploy to Railway (one-click cloud)

1. Push the repo to GitHub.
2. Create a new project on [railway.app](https://railway.app).
3. Add a **Node.js** service pointing to the `backend/` root.
4. Set the start command: `node server.js`
5. Set environment variable: `NODE_ENV=production`
6. Add a **build** step for the frontend — or run the build locally and commit `frontend/dist/`.
7. Click **Deploy**.

> Railway auto-detects `package.json` and installs Node.js. Install Python, g++, and Java in a `Dockerfile` for full language support (see below).

---

## Deploy with Docker (recommended for full language support)

```dockerfile
# Dockerfile (place in coding-platform/ root)
FROM node:20-slim

# Install runtimes
RUN apt-get update && apt-get install -y \
    python3 g++ default-jdk \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Build frontend
COPY frontend/package*.json ./frontend/
RUN cd frontend && npm ci
COPY frontend/ ./frontend/
RUN cd frontend && npm run build

# Install backend
COPY backend/package*.json ./backend/
RUN cd backend && npm ci --omit=dev
COPY backend/ ./backend/

WORKDIR /app/backend
ENV NODE_ENV=production
EXPOSE 3001
CMD ["node", "server.js"]
```

```bash
# Build and run
docker build -t code-arena .
docker run -p 3001:3001 code-arena
```

`docker-compose.yml` for a simple stack:

```yaml
version: "3.9"
services:
  app:
    build: .
    ports:
      - "3001:3001"
    restart: unless-stopped
    environment:
      - NODE_ENV=production
```

```bash
docker compose up -d
```

---

## Adding New Problems

Edit `backend/data/problems.js` and add an entry to the `problems` array:

```js
{
  id         : "your-problem-id",          // unique slug
  title      : "Your Problem Title",
  difficulty : "Easy" | "Medium" | "Hard",
  tags       : ["Tag1", "Tag2"],
  description: "Problem statement. Use **bold** and `code`.",
  inputFormat: "Describe stdin format",
  outputFormat: "Describe expected stdout",
  constraints: ["1 ≤ N ≤ 10⁵"],
  examples: [
    { input: "3 5", output: "8", explanation: "3+5=8" }
  ],
  testCases: [
    { input: "3 5",  expected: "8",  visible: true  },  // shown to user
    { input: "0 0",  expected: "0",  visible: false },  // hidden (submit only)
  ],
  starterCode: {
    python    : "# Python starter\n",
    javascript: "// JS starter\n",
    cpp       : "// C++ starter\n",
    java      : "// Java starter\n",
  },
}
```

Restart the backend — no frontend changes needed.

---

## Security Notes

> Running arbitrary user code on a server is inherently risky. This platform is built for **trusted environments** (personal use, internal hackathons, controlled classrooms).

For production public-facing use:
- Run code in **Docker containers** per request (see `executor.js` — replace `spawn` with `docker run --rm --network none --memory 128m`)
- Add **rate limiting** (`express-rate-limit`)
- Run the backend as a **non-root user**
- Disable network access inside containers (`--network none`)

---

## API Reference

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/problems` | List all problems (no test cases) |
| `GET` | `/api/problems?difficulty=Easy` | Filter by difficulty |
| `GET` | `/api/problems/:id` | Full problem + visible test cases |
| `POST` | `/api/run` | Execute against visible test cases |
| `POST` | `/api/submit` | Execute against all test cases |

**POST body:**
```json
{
  "problemId": "two-sum",
  "language": "python",
  "code": "..."
}
```

---

## Problems Included

| # | Title | Difficulty | Tags |
|---|---|---|---|
| 1 | Add Two Numbers | Easy | Math, I/O |
| 2 | Palindrome Check | Easy | Strings |
| 3 | FizzBuzz | Easy | Math |
| 4 | Two Sum | Medium | Array, Hash Map |
| 5 | Valid Parentheses | Medium | Stack |
| 6 | Maximum Subarray Sum | Medium | DP / Kadane's |
| 7 | Trapping Rain Water | Hard | Two Pointers |
| 8 | Longest Increasing Subsequence | Hard | DP / Binary Search |
| 9 | N-Queens Count | Hard | Backtracking |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Editor | Monaco Editor (`@monaco-editor/react`) |
| Backend | Node.js + Express |
| Code Execution | `child_process.spawn` with timeout |
| Fonts | Outfit (UI) + JetBrains Mono (code) |
