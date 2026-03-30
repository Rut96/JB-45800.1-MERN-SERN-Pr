import { configDotenv } from "dotenv"

configDotenv();

class AppConfig {
    public readonly port = process.env.PORT || 4000;
    public readonly host = process.env.DB_HOST || "localhost";
    public readonly user = process.env.DB_USER || "root";
    public readonly password = process.env.DB_PASSWORD;
    public readonly database = process.env.DB_NAME || "jb-movies";
    public readonly imagesWebPath = process.env.IMAGES_WEB_PATH;

    public readonly jwtSecret = process.env.JWT_SECRET;
    public readonly hashSalt = process.env.HASH_SALT;
}

export const appConfig = new AppConfig();