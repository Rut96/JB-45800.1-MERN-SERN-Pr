class AppConfig {
	public readonly baseUrl = import.meta.env.VITE_BASE_URL;
    public readonly movieUrl = this.baseUrl + 'api/movies';

    public readonly registerUrl = this.baseUrl + 'api/register';
    public readonly loginUrl = this.baseUrl + 'api/login';
}

export const appConfig = new AppConfig();
