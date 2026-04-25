# Quick Start

## Get Running in 3 Minutes

### 1. Prerequisites

- Node.js 18+
- npm

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the App

```bash
npm start
```

Open `http://localhost:3000`.

## Useful Commands

```bash
npm start          # Development server
npm test           # Unit tests
npm run build      # Production build
```

## Troubleshooting

### Port 3000 already in use (Windows)

```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Next Steps

1. Review [README.md](README.md) for architecture and feature details.
2. Browse route pages in `src/Pages` and shared UI in `src/Components`.
