class AppConfig {
    public readonly baseUrl = import.meta.env.VITE_APP_BASE_URL;
    public readonly moviesUrl = this.baseUrl + "/movies";
}

export const appConfig = new AppConfig();
