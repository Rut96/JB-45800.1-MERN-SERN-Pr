import axios from "axios";
import type { UserModel } from "../Models/UserModel";
import { appConfig } from "../Utils/AppConfig";
import type { CredentialsModel } from "../Models/CredentialsModel";
import { jwtDecode } from "jwt-decode";
import { userActions } from "../Redux/UserSlice";
import { store } from "../Redux/Store";

class UserService {

    // public user: UserModel | null = null;  // пока нет редакса, который будет хранить юзера, то юзер будет храниться в сервисе

    public constructor() {
        // load token
        const token = localStorage.getItem("token");

        //if not exist
        if (!token) return;

        // REDUX - if exist - extract user from token and init user in global state
        this.initUser(token);

    }

    // private decodeToken(token: string): void {
    //     const decoded = jwtDecode<{ user: UserModel }>(token);
    //     this.user = decoded.user; // пока нет редакса
    // }

    // extract user from token and send to redux
    private initUser(token: string): void {

        // extract container object from the token: (npm i jwt-decode) 
        const container = jwtDecode<{ user: UserModel }>(token);

        // extract user from container
        const dbUser = container.user;

        // init user in global store
        const action = userActions.initUser(dbUser);
        store.dispatch(action);
    }

    // register a new user
    public async register(user: UserModel): Promise<void> {

        // send use to backend for register
        const response = await axios.post<string>(appConfig.registerUrl, user);

        // get back a JWT token:
        const token = response.data;

        // save token
        localStorage.setItem("token", token);

        // this.decodeToken(token); // пока нет редакса
        // REDUX - extract user from token and init user in global state
        this.initUser(token);
    }

    // login as existing user:
    public async login(credentials: CredentialsModel): Promise<void> {

        // send use to backend for login
        const response = await axios.post<string>(appConfig.loginUrl, credentials);

        // get back a JWT token:
        const token = response.data;

        // save token
        localStorage.setItem("token", token);

        // this.decodeToken(token); // пока нет редакса
        this.initUser(token); // REDUX - extract user from token and init user in global state

    }

    // logout:
    public logout() {

        // logout from redux
        const action = userActions.logoutUser();
        store.dispatch(action);

        // delete token
        localStorage.removeItem("token");

        // this.user = null; // пока нет редакса
    }

}

export const userService = new UserService();
