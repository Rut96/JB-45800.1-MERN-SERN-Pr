import express, { Express } from "express";
import cors from 'cors'
import path from "path";
import fileUpload from "express-fileupload";
import { fileSaver } from "uploaded-file-saver";
import { movieController } from "./5-controllers/movie-controller";
import { errorMiddleware } from "./6-middleware/error-middleware";
import { appConfig } from "./2-utils/app-config";
import { userController } from "./5-controllers/user-contoller";

class App {

    private server: Express;

    public start(): void {
        this.server = express();

        this.server.use(cors());

        this.server.use(express.json());

        this.server.use(fileUpload());

        const absolutePath = path.join(__dirname, "1-assets", "images");
        fileSaver.config(absolutePath);

        this.server.use('/api', movieController.router, userController.router);

        this.server.use('*path', errorMiddleware.routeNotFound);

        this.server.use(errorMiddleware.catchAll);

        this.server.listen(appConfig.port, () => console.log(`Listening on port ${appConfig.port}...`));
    }

}

const app = new App();

app.start();