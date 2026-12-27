# PlaySmart Channels

Records simulated sales-channel updates from the warehouse outbound queue. Does not import warehouse domain code.

This service depends on [`@playsmart/contract`](https://github.com/playsmarttal/contract) (`github:playsmarttal/contract`). It talks to other PlaySmart processes over HTTP.

## Local setup

```bash
cp .env.example .env
npm install
npm start
```

Health check: `GET /health` on port 3011.

## Checks

```bash
npm test
```
