import { configDotenv } from "dotenv";
// dotenv reads your .env file and injects its variables into process.env. Without it, your port, host, user,   
// password, and database would all be empty.          
configDotenv();

class AppConfig {
    public readonly port = +process.env.PORT;
    public readonly host = process.env.MYSQL_HOST;
    public readonly user = process.env.MYSQL_USER;
    public readonly password = process.env.MYSQL_PASSWORD;
    public readonly database = process.env.MYSQL_DATABASE;

    public readonly imagesWebPath = process.env.IMAGES_WEB_PATH;

    public readonly jwtSecret = process.env.JWT_SECRET;
    public readonly hashingSalt = process.env.HASHING_SALT;

    public readonly isProduction = "production";
    public readonly isDevelopment = "development";
    public readonly isTest = "test";
}

export const appConfig = new AppConfig();


