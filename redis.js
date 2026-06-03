import { createClient } from 'redis';
import dotenv from 'dotenv';

// Load .env into process.env
dotenv.config();

const redisUrl = process.env.URL;
if (!redisUrl) {
    console.error('Missing Redis URL. Please set URL in your .env file (e.g. URL=redis://user:pass@host:port).');
    process.exit(1);
}

const client = createClient({ url: redisUrl });

client.on('error', err => console.log('Redis Client Error', err));

await client.connect();

try {
    const getkey = await client.get('name');
    const storeName = await client.set('name', 'Sagar_Raj');
    console.log('StoreName', storeName);

    const keys = await client.keys('*');
    console.log('Keys', keys);

    const setnx = await client.setNX('naam', 'Sagar Raj');
    console.log('SetNX', setnx);

    const mget = await client.mGet(['name', 'naam']);
    console.log('MGet', mget);

    const del = await client.del('name');
    console.log('Del', del);
    console.log('GetKey', getkey);

    const getrange = await client.getRange('naam', 0, -1);
    console.log('GetRange', getrange);

    const setrange = await client.setRange('naam', 0, 'Sagar_Raj');
    console.log('SetRange', setrange);

    const exists = await client.exists('naam');
    console.log('Exists', exists);

    const expire = await client.expire('naam', 60); // Set key to expire in 60 seconds
    console.log('Expire', expire);

    const ttl = await client.ttl('naam');
    console.log('TTL', ttl);

} finally {
    await client.disconnect();
    process.exit(0);
}