import { Client } from 'pg'

export const client = await new Client({
    password:'pass',
    user: 'postgres',
    port: 5432,
}).connect()
 