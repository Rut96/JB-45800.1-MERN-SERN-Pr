import { configDotenv } from "dotenv";
// dotenv reads your .env file and injects its variables into process.env. Without it, your port, mongoUri,
// and other config would all be empty.
configDotenv();

class AppConfig {
    public readonly port = +process.env.PORT;

    // MongoDB connection string (replaces MySQL host/user/password/database):
    public readonly mongoUri = process.env.MONGO_URI;

    public readonly imagesWebPath = process.env.IMAGES_WEB_PATH;

    public readonly jwtSecret = process.env.JWT_SECRET;
    public readonly hashingSalt = process.env.HASHING_SALT;

    public readonly isProduction = "production";
    public readonly isDevelopment = "development";
    public readonly isTest = "test";
}

export const appConfig = new AppConfig();
