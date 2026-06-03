Redis short revision notes

Purpose: Quick one-page cheat sheet for the Redis commands and client calls used in this repo. Keep this near your code for fast recall.

dotenv.config()
- Purpose: load `.env` into process.env
- Input: none (reads .env)
- Output: sets process.env vars
- Tip: If `URL` missing, your script should exit with a helpful message.

createClient({ url })
- Purpose: create a node-redis client configured with the provided URL
- Input: `{ url: 'redis://user:pass@host:port' }`
- Output: client object with command methods and events
- Tip: Use `rediss://` for TLS.

client.connect()
- Purpose: open connection to Redis (await this before commands)
- Input: none
- Output: Promise<void>
- Tip: Fails on network/auth errors.

client.on('error', cb)
- Purpose: listen for client errors (network/auth/protocol)
- Example: client.on('error', err => console.error(err))
- Tip: Always attach to avoid uncaught exceptions.

client.get(key)
- Purpose: GET value for `key`
- Input: `key` (string)
- Output: Promise<string | null>
- Example: await client.get('name') // 'Sagar_Raj' or null

client.set(key, value)
- Purpose: SET key to value
- Input: key, value
- Output: Promise<'OK'>
- Example: await client.set('name','Sagar_Raj') // 'OK'
- Tip: Use EX or PX to set TTL if needed.

client.setNX(key, value)
- Purpose: SETNX - set only if key doesn't exist
- Input: key, value
- Output: Promise<number> (1 if set, 0 if not)
- Example: await client.setNX('lock','me') // 1 or 0
- Tip: Not a complete lock system; add TTL or use Redlock.

client.mGet([keys])
- Purpose: MGET - get multiple keys at once
- Input: array of keys
- Output: Promise<Array<string|null>>
- Example: await client.mGet(['a','b']) // ['x', null]

client.del(...keys)
- Purpose: DEL - delete keys
- Input: one or more keys
- Output: Promise<number> (count deleted)
- Example: await client.del('name') // 1

client.keys(pattern)
- Purpose: KEYS - list keys matching pattern
- Input: pattern like 'user:*' or '*'
- Output: Promise<Array<string>>
- Example: await client.keys('example:*') // ['example:name']
- Warning: O(N) operation; avoid in production. Use SCAN for large DBs.

client.getRange(key, start, end)
- Purpose: GETRANGE - substring by byte offsets
- Input: key, start, end (inclusive, -1 = last byte)
- Output: Promise<string>
- Example: await client.getRange('name',0,-1) // full string
- Tip: Byte offsets; be careful with multibyte chars.

client.setRange(key, offset, value)
- Purpose: SETRANGE - overwrite part of string starting at offset
- Input: key, offset (>=0), value
- Output: Promise<number> (new length)
- Example: await client.setRange('name',0,'Hi') // new length
- Note: Pads with zero bytes if offset beyond current length.

client.exists(...keys)
- Purpose: EXISTS - check if keys exist
- Input: one or more keys
- Output: Promise<number> (count that exist)
- Example: await client.exists('name') // 1

client.expire(key, seconds)
- Purpose: EXPIRE - set a TTL (time to live) on a key in seconds
- Input: key (string), seconds (integer)
- Output: Promise<number> (1 if TTL set, 0 if key does not exist)
- Example: await client.expire('naam', 60) // 1
- Tip: Use to make keys automatically expire (useful for caches and temporary locks).

client.ttl(key)
- Purpose: TTL - get remaining time to live for a key in seconds
- Input: key (string)
- Output: Promise<number> (remaining seconds, -1 if key exists but has no TTL, -2 if key does not exist)
- Example: await client.ttl('naam') // e.g. 59
- Tip: Useful to check expiry status; -1 means persistent key.

client.disconnect()
- Purpose: close connection cleanly
- Input: none
- Output: Promise<void>
- Tip: Call this before process exit to avoid dangling handles.

process.exit(code)
- Purpose: exit the Node process with provided code
- Input: code (0 success, non-zero error)
- Tip: Gracefully disconnect first to avoid abrupt termination.

Quick reminders
- Use `.env.example` as a template; never commit `.env`.
- Replace KEYS with SCAN for production iterating large keyspaces.
- Use TTLs (EX/PX) for ephemeral locks and caching.
- For distributed locks, use a dedicated library like `redlock`.

That's it — keep this file for quick revision when you revisit the repo.