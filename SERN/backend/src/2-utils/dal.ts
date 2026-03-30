// import mysql2, { PoolOptions, QueryError, QueryResult } from "mysql2";
import { appConfig } from "./app-config";
// "/promise" makes all mysql2 methods return Promises → we can use async/await.
// Without "/promise" — mysql2 methods use callbacks instead of returning Promises.
import mysql2, { PoolOptions, QueryResult } from "mysql2/promise";

// DAL = Data Access Layer — one class responsible for all DB communication.
class DAL {

    // PoolOptions — TypeScript interface that defines what fields the config can have.
    private options: PoolOptions = {
        host: appConfig.host,
        user: appConfig.user,
        password: appConfig.password,
        database: appConfig.database,
    };

    // Pool = a set of reusable connections managed automatically.
    // Unlike a single connection, a pool can serve multiple requests in parallel.
    // readonly — the pool is created once when the class is instantiated, never reassigned.
    private readonly connection = mysql2.createPool(this.options);

    // This function ONLY works with the "/promise" import above (line 4).
    // Without it, .execute() uses callbacks and does NOT return a Promise, so await breaks.
    // .execute() with "/promise" import returns Promise<[rows, fields]> —
    // we destructure to grab only rows.
    public async execute(sql: string, values?: (number | string)[]): Promise<QueryResult> {
        const [result] = await (this.connection as any).execute(sql, values);
        return result;
    }

    // Since we don't have "/promise", .query() uses a callback: (err, result) => {...}
    // We wrap it in `new Promise` to convert callback style → Promise style.
    // This technique is called promisification.
    //
    // sql — the query string, e.g. "SELECT * FROM movies WHERE id = ?"
    // values — optional array to fill "?" placeholders safely (prevents SQL injection).
    // (number | string)[] — because SQL params are typically IDs (number) or text (string).
    // public execute(sql: string, values?: (number | string)[]): Promise<QueryResult> {
    //     return new Promise<QueryResult>((resolve, reject) => {
    //         (this.connection as any).query(sql, values, (err: QueryError, result: QueryResult) => {
    //             if (err) {
    //                 reject(err); // Promise fails → caller catches the error.
    //                 return;      // Stop here so we don't also call resolve.
    //             }
    //             resolve(result); // Promise succeeds → caller gets the rows.
    //         });
    //     });
    // }
}

// Singleton — we create ONE instance and export it.
// Every file that imports `dal` shares the same pool.
export const dal = new DAL();
