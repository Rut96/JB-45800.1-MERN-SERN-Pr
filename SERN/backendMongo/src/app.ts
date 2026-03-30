import express, { Express } from 'express';
import cors from "cors";
import fileUpload from 'express-fileupload';
import path from 'path';
import { fileSaver } from 'uploaded-file-saver';
import { movieController } from './5-controllers/movie-controller';
import { userController } from './5-controllers/user-controller';
import { appConfig } from './2-utils/app-config';
import { errorMiddleware } from './6-middleware/error-middleware';
import "./2-utils/dal"; // connects to MongoDB on startup

class App {

    private server: Express;

    public start(): void {
        //create express server
        this.server = express();

        // enable cors:
        this.server.use(cors());
        // this.server.use(cors({ origin: ["http://localhost:3000", "https://localhost:3000"] })); // enabling cors for these frontend addresses

        //tell express create req.body from body obj json
        this.server.use(express.json())

        // tell express to create req.files obj from files sent by the front
        this.server.use(fileUpload());

        // connect file saver:
        // path - absolute path to the folder where we want to save the files sent by the front. 
        // (we will create this folder in the project root, and name it "images")
        const absolutePath = path.join(__dirname, "1-assets", "images");
        fileSaver.config(absolutePath);

        //connect controllers(routers) to the server 
        this.server.use("/api", movieController.router);
        this.server.use("/api", userController.router);
        
        // register route not found middleware
        this.server.use("*path",errorMiddleware.routeNotFound);

        // register catch all middleware
        this.server.use(errorMiddleware.catchAll);

        // run server:
        this.server.listen(appConfig.port, () => console.log(`Listening on http://localhost:${appConfig.port}`));

    }
}

const app = new App();
app.start();