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

// let city=await client.lPush("city",["Patna","Delhi","Mumbai"]);

// console.log("City",city);

// let rpush=await client.rPush("city",["Kolkata","Chennai"]);

// console.log("RPush",rpush);

let lrange=await client.lRange("city",0,-1);
let key= await client.keys("*");
console.log("Keys",key);
console.log("LRange",lrange);

let len=await client.lLen("city");
console.log("Length",len);
// let lpop=await client.lPop("city");
// console.log("LPop",lpop);

// let rpop=await client.rPop("city");
// console.log("RPop",rpop);

// let blpop=await client.blPop("city",0);
// console.log("BLPop",blpop);

// let brpop=await client.brPop("city",0);
// console.log("BRPop",brpop);;
let lindex=await client.lIndex("city",1);
console.log("LIndex",lindex);



process.exit(0);


