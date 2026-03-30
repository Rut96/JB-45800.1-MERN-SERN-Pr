import axios from "axios";
import type { UserModel } from "../Models/UserModel";
import { appConfig } from "../Utils/AppConfig";
import type { CredentialsModel } from "../Models/CredentialsModel";
import { jwtDecode } from "jwt-decode";
import { userActions } from "../Redux/UserSlice";
import { store } from "../Redux/Store";

class UserService {

    public constructor() {
        const token = localStorage.getItem("token");
        if (!token) return;
    }

    public async register(user: UserModel): Promise<void> {
        const response = await axios.post(appConfig.registerUrl, user);
        const token = response.data;
        localStorage.setItem("token", token);

        this.initUser(token);
    }

    public async login(credentials: CredentialsModel): Promise<void> {
        const response = await axios.post(appConfig.loginUrl, credentials);
        const token = response.data;
        localStorage.setItem("token", token);

        this.initUser(token);
    }

    public logout(): void {
        const action= userActions.logoutUser()
        store.dispatch(action);

        localStorage.removeItem("token");
    }

    private initUser(token: string): void {
        // const container = jwtDecode<{ user: UserModel}>(token)
        const container = jwtDecode(token) as { user: UserModel };
        const dbUser = container.user;

        const action = userActions.initUser(dbUser);
        store.dispatch(action);
    }
}

export const userService = new UserService();
