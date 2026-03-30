export class MovieModel {
	// added to tsconfig "strictNullChecks":false to prevent errors, also can do id? or id! or  id: number | undefined
    public id: number | string;
    public title: string;
    public year: number;
    public genre: string;
    public director: string;
    public rating: number;
    public description: string;
    public imageName: string;
    public image: File;
}
