import { createClient } from 'redis';
import chalk from 'chalk';
import { host, passwerd, ports, username } from '../config.js';

export const clients = createClient({
    username: username,
    password: passwerd,
    socket: {
        host: host,
        port: 16833
    }
})

clients.on('error', (err) => console.log(chalk.red('Redis Client Error'), err));
clients.on("connect", () => console.log(chalk.green("Redis Client Connected")))

async function asyncConnectRedis() {
    return await clients.connect()
}

asyncConnectRedis()