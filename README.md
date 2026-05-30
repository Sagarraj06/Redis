Redis example project

This small project demonstrates connecting to a Redis server from Node.js using the official `redis` client and loading the connection URL from a `.env` file for secure configuration.

Why this repository exists

- Show how to keep credentials out of source code by using environment variables.
- Demonstrate a few basic Redis operations (get, set, keys, exists, mget, del, getrange/setrange, setnx).

Files you should know about

- `redis.js` - The main script. It loads environment variables with `dotenv`, connects to Redis using the `URL` environment variable, runs a few sample commands, then disconnects.
- `.env` - Stores secret configuration (not committed to git). Add your Redis URL here.
- `.gitignore` - Ensures `.env`, `node_modules`, and other local/system files are ignored.

Setup (quick)

1. Install dependencies (you probably already ran this):

```bash
npm install
```

2. Create a `.env` file in the repository root with your Redis connection URL. Example:

```
# .env
# Replace with your real connection string. Example format:
# URL=redis://default:yourpassword@your-redis-host:6379
URL=redis://default:mysecretpassword@redis.example.com:6379
```

3. Run the script:

```bash
node redis.js
```

What the script does

- Loads environment variables from `.env` using `dotenv`.
- Checks that `URL` is present; if not, it prints a helpful error and exits.
- Connects to Redis and executes some example operations:
  - set/get a key
  - list keys
  - setNX
  - mGet
  - del
  - getRange/setRange
  - exists
- Disconnects and exits.

Security notes (important)

- Never commit `.env` or your real credentials to version control.
- Use `.env.example` to show which variables are required (but do not include secrets).
- For production, prefer secure secret storage (cloud secret managers, environment variables injected by your deployment system, etc.) instead of `.env` files.

Suggested next steps

- Add a `.env.example` containing `URL=` as a template for contributors.
- Add a small test or a script to run only non-destructive read-only checks against Redis.
- Split the Redis connection into a module you can reuse in larger projects.

Redis-only examples

To make it easier to try Redis-specific commands without unrelated content, this repo includes a small examples script:

- `examples/redis_examples.js` — a focused script that demonstrates `set`, `get`, `mGet`, `setNX`, `getRange`, `setRange`, `keys`, `exists`, and `del` using keys prefixed with `example:`. It cleans up after itself when possible.
- `.env.example` — copy this to `.env` and fill in your `URL`.

How to run the examples:

```bash
# copy the example env and edit it
cp .env.example .env
# edit .env and provide your Redis URL
node examples/redis_examples.js
```

