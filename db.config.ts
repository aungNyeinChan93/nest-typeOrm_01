/* eslint-disable prettier/prettier */
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions.js";


export const pgConfig: PostgresConnectionOptions = {
    type: "postgres",
    // url: process.env.DATABASE_URL,
    url: 'postgresql://neondb_owner:npg_yZIm9LOH6EXD@ep-small-math-a1xux7e7-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require',
    port: 3306,
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    logger: "simple-console",
    synchronize: true // dev mode only,

};
