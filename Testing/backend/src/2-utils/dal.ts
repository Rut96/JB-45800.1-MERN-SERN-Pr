// DAL - Data Access Layer - db connection

import mysql2, { PoolOptions, QueryError, QueryResult } from "mysql2/promise";
import { appConfig } from "./app-config";

class DAL {
    
    private options: PoolOptions = {
        host: appConfig.host,
        user: appConfig.user,
        password: appConfig.password,
        database: appConfig.database,
    }

    private readonly connection = mysql2.createPool(this.options)


    // VAR 1: 
    // public execute(sql: string, values?: (number | string)[]): Promise<any> {
    //     return new Promise<QueryResult>((resolve, reject) => {
    //         (this.connection as any).query(sql, values, (err: QueryError , result:QueryResult) => {
    //             if (err) {
    //                 reject(err);
    //                 return;
    //             } else {
    //                 resolve(result);
    //             }
    //         });
    //     });
    // }

    // VER 2: 
    public async execute(sql: string, values?: (number | string)[]): Promise<QueryResult> {
        const [result] = await (this.connection as any).query(sql, values);
        return result as QueryResult;
    }
}

export const dal = new DAL();