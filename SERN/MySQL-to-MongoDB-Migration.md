# MySQL to MongoDB Migration Guide

This guide explains how to convert the SERN backend from MySQL to MongoDB (Mongoose).

---

## What Changes and What Stays the Same

### Changes:
| File | What Changes |
|------|-------------|
| `.env` | MySQL vars replaced with `MONGO_URI` |
| `2-utils/app-config.ts` | MySQL fields replaced with `mongoUri` |
| `2-utils/dal.ts` | MySQL pool replaced with Mongoose connection |
| `2-utils/cyber.ts` | `UserModel` class replaced with `IUserModel` interface |
| `3-models/movie-model.ts` | Zod class replaced with interface + Mongoose schema |
| `3-models/user-model.ts` | Zod class replaced with interface + Mongoose schema |
| `3-models/credentials-model.ts` | Zod class replaced with plain interface |
| `4-services/movie-service.ts` | SQL queries replaced with Mongoose methods |
| `4-services/user-service.ts` | SQL queries replaced with Mongoose methods |
| `5-controllers/movie-controller.ts` | Removed class constructors, pass `req.body` directly |
| `5-controllers/user-controller.ts` | Removed class constructors, pass `req.body` directly |
| `app.ts` | Added `import "./2-utils/dal"` to trigger connection |
| `package.json` | `mysql2` replaced with `mongoose`, `zod` removed |

### No changes needed:
- **Error middleware** (same error classes)
- **Security middleware** (same JWT logic)
- **Frontend** (same API routes, same responses)
- **File uploads** (fileSaver is DB-independent)

---

## Step 1: Install Dependencies

```bash
npm uninstall mysql2 zod
npm install mongoose
```

---

## Step 2: Update `.env`

```env
PORT = 4000

# Database (MongoDB instead of MySQL):
MONGO_URI = "mongodb://localhost:27017/jb-movies"

IMAGES_WEB_PATH = "http://localhost:4000/api/movies/images/"

# Secrets:
JWT_SECRET = "very secret, very long, and very strong secret!!!"
HASHING_SALT = "Salting salty salt"
```

---

## Step 3: Update `app-config.ts`

Replace MySQL fields with a single `mongoUri`:

```typescript
// Before (MySQL):
public readonly host = process.env.MYSQL_HOST;
public readonly user = process.env.MYSQL_USER;
public readonly password = process.env.MYSQL_PASSWORD;
public readonly database = process.env.MYSQL_DATABASE;

// After (MongoDB):
public readonly mongoUri = process.env.MONGO_URI;
```

---

## Step 4: Replace `dal.ts` (Data Access Layer)

The entire DAL changes. Instead of a MySQL connection pool with `execute(sql)`,
we use Mongoose's `connect()` — and queries are done through Models, not through DAL.

```typescript
// Before (MySQL):
import mysql2 from "mysql2";
class DAL {
    private readonly connection = mysql2.createPool(options);
    public execute(sql: string, values?: any[]): Promise<any> { ... }
}
export const dal = new DAL();

// After (MongoDB):
import mongoose from "mongoose";
import { appConfig } from "./app-config";

mongoose.connect(appConfig.mongoUri)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection failed:", err));

export default mongoose;
```

Key difference: With MySQL, the DAL was the central query executor.
With MongoDB/Mongoose, each Model handles its own queries — the DAL just connects.

---

## Step 5: Replace Models (Zod classes -> Interfaces + Mongoose Schemas)

With MySQL we used **Zod classes** for validation (validate before sending SQL).
With MongoDB we use **interfaces + Mongoose schemas** — Mongoose validates automatically on `.create()` and `.findByIdAndUpdate()`.

### `3-models/movie-model.ts`

```typescript
// Before (MySQL + Zod):
import { z } from "zod";
export class MovieModel {
    public id: number;
    public title: string;
    // ... fields + constructor + Zod schemas + validateInsert() + validateUpdate()
}

// After (MongoDB + Mongoose):
import { Document, Schema, model } from "mongoose";

// 1. Interface describing a movie model:
export interface IMovieModel extends Document {
    title: string;
    year: number;
    genre: string;
    director: string;
    rating: number;
    description: string;
    image: any;
    imageName: string;
}

// 2. Schema describing rules regarding movie model:
export const MovieSchema = new Schema<IMovieModel>({
    title:       { type: String, required: true, minlength: 2, maxlength: 255 },
    year:        { type: Number, required: true, min: 1888, max: 2030 },
    genre:       { type: String, required: true, minlength: 2, maxlength: 100 },
    director:    { type: String, required: true, minlength: 2, maxlength: 255 },
    rating:      { type: Number, required: true, min: 0, max: 10 },
    description: { type: String, maxlength: 5000 },
    imageName:   { type: String, maxlength: 500 },
}, {
    versionKey: false, // do not add __v to added documents
    id: false          // don't duplicate _id to id
});

// 3. Model ("modelName", modelSchema, collection):
export const MovieModel = model<IMovieModel>("MovieModel", MovieSchema, "movies");
```

### `3-models/user-model.ts`

```typescript
// Before (MySQL + Zod):
import { z } from "zod";
export class UserModel {
    public id: number;
    // ... fields + constructor + Zod schema + validateRegister()
}

// After (MongoDB + Mongoose):
import { Document, Schema, model } from "mongoose";

// 1. Interface:
export interface IUserModel extends Document {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    roleId: number;
}

// 2. Schema:
export const UserSchema = new Schema<IUserModel>({
    firstName: { type: String, required: true, minlength: 2, maxlength: 100 },
    lastName:  { type: String, required: true, minlength: 2, maxlength: 100 },
    email:     { type: String, required: true, unique: true, minlength: 2, maxlength: 100 },
    password:  { type: String, required: true, minlength: 5, maxlength: 200 },
    roleId:    { type: Number, required: true, default: 2 },
}, {
    versionKey: false,
    id: false
});

// 3. Model:
export const UserModel = model<IUserModel>("UserModel", UserSchema, "users");
```

### `3-models/credentials-model.ts`

```typescript
// Before (MySQL + Zod):
import { z } from "zod";
export class CredentialsModel {
    // ... fields + constructor + Zod schema + validateLogin()
}

// After (MongoDB):
// Simple interface — not a collection, no Mongoose schema needed:
export interface ICredentialsModel {
    email: string;
    password: string;
}
```

### Why no more Zod?

| | MySQL approach | MongoDB approach |
|---|---|---|
| **Validation** | Zod validates before SQL query | Mongoose schema validates on `.create()` / `.update()` |
| **Model definition** | Class with constructor | Interface + Schema |
| **Type safety** | Class type | `Schema<IMovieModel>` generic |

Mongoose schema validation is enough — no need for a separate validation library.

---

## Step 6: Rewrite Services (SQL -> Mongoose)

### MongoDB Query Comparison

| Operation | MySQL (SQL) | MongoDB (Mongoose) |
|-----------|------------|-------------------|
| Get all | `SELECT * FROM movies` | `MovieModel.find()` |
| Get one | `SELECT * FROM movies WHERE id = ?` | `MovieModel.findById(id)` |
| Insert | `INSERT INTO movies(...) VALUES(...)` | `MovieModel.create({...})` |
| Update | `UPDATE movies SET ... WHERE id = ?` | `MovieModel.findByIdAndUpdate(id, {...}, {new: true})` |
| Delete | `DELETE FROM movies WHERE id = ?` | `MovieModel.findByIdAndDelete(id)` |
| Find by field | `SELECT * FROM users WHERE email = ?` | `UserModel.findOne({ email })` |

### `movie-service.ts` — Before vs After

**getAllMovies:**
```typescript
// Before:
const sql = `SELECT * FROM movies`;
const movies = await dal.execute(sql);

// After:
const movies = await MovieModel.find().lean();
```

**getOneMovie:**
```typescript
// Before:
const sql = `SELECT * FROM movies WHERE id = ?`;
const movies = await dal.execute(sql, [id]);
const movie = movies[0];

// After:
const movie = await MovieModel.findById(id).lean();
```

**addMovie:**
```typescript
// Before:
movie.validateInsert(); // Zod validation
const sql = `INSERT INTO movies(title, ...) VALUES(?, ...)`;
await dal.execute(sql, [movie.title, ...]);

// After (Mongoose validates automatically on create):
const dbMovie = await MovieModel.create({ title, year, genre, director, rating, description, imageName });
```

**updateMovie:**
```typescript
// Before:
movie.validateUpdate(); // Zod validation
const sql = `UPDATE movies SET title=?, ... WHERE id=?`;
await dal.execute(sql, [movie.title, ..., movie.id]);

// After (runValidators: true makes Mongoose validate on update too):
const dbMovie = await MovieModel.findByIdAndUpdate(id, { title, year, ... }, { new: true, runValidators: true });
```

**deleteMovie:**
```typescript
// Before:
const sql = `DELETE FROM movies WHERE id = ?`;
await dal.execute(sql, [id]);

// After:
await MovieModel.findByIdAndDelete(id);
```

### `user-service.ts` — Before vs After

**register:**
```typescript
// Before:
user.validateRegister(); // Zod validation
const sql = "INSERT INTO users(firstName, ...) VALUES(?, ...)";
const result = await dal.execute(sql, values);
user.id = result.insertId;

// After (Mongoose validates automatically):
const dbUser = await UserModel.create({ firstName, lastName, email, password, roleId });
user.id = dbUser._id;
```

**login:**
```typescript
// Before:
credentials.validateLogin(); // Zod validation
const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
const users = await dal.execute(sql, [email, password]);
const user = users[0];

// After:
const user = await UserModel.findOne({ email, password }).lean();
```

---

## Step 7: Update Controllers

Since we no longer have classes with constructors, controllers pass `req.body` directly:

```typescript
// Before (MySQL — create class instance for Zod validation):
const movie = new MovieModel(req.body);
const dbMovie = await movieService.addMovie(movie);

// After (MongoDB — pass req.body directly, Mongoose validates):
const dbMovie = await movieService.addMovie(req.body);
```

Also, MongoDB uses string `_id` instead of numeric `id`:
```typescript
// Before:
req.body.id = +req.params.id; // numeric id

// After:
req.body._id = req.params.id; // string ObjectId
```

---

## Step 8: Update `cyber.ts`

Replace class type with interface:
```typescript
// Before:
import { UserModel } from "../3-models/user-model";
public getNewToken(user: UserModel): string { ... }

// After:
import { IUserModel } from "../3-models/user-model";
public getNewToken(user: IUserModel): string { ... }
```

---

## Step 9: Import DAL in `app.ts`

Add one import at the top of `app.ts` to trigger the MongoDB connection:

```typescript
import "./2-utils/dal"; // connects to MongoDB on startup
```

---

## Key Differences Summary

| Concept | MySQL | MongoDB |
|---------|-------|---------|
| Data structure | Table with rows | Collection with documents |
| ID field | `id` (auto-increment integer) | `_id` (ObjectId string) |
| Schema definition | SQL CREATE TABLE | Mongoose Schema |
| Query language | SQL strings | JavaScript methods |
| Relationships | JOINs / foreign keys | Embedded docs or references |
| Connection | Pool of connections | Single connection via `mongoose.connect()` |
| Validation | Zod (manual, before query) | Mongoose schema (automatic, on save) |
| Model pattern | Class + constructor | Interface + Schema + model() |

---

## Important Notes

1. **`_id` vs `id`**: MongoDB uses `_id` (ObjectId). Your frontend may need to handle this if it currently uses numeric `id`.

2. **No SQL injection risk**: Mongoose methods don't use raw strings, so parameterized queries are not needed.

3. **Mongoose validates automatically** on `.create()`. For `.findByIdAndUpdate()`, add `{ runValidators: true }` to enable validation on updates too.

4. **Make sure MongoDB is running** before starting the server:
   ```bash
   # If installed via Homebrew:
   brew services start mongodb-community

   # Or manually:
   mongod
   ```
