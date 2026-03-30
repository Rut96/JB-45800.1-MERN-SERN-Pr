import { IMovieModel, MovieModel } from "../3-models/movie-model";
import { appConfig } from "../2-utils/app-config";
import { NotFoundError } from "../3-models/errors-model";
import { fileSaver } from "uploaded-file-saver";

// Convert _id to id so the frontend can use movie.id:
function addId(doc: any) {
    doc.id = doc._id.toString();
    return doc;
}

class MovieService {

    public async getAllMovies() {
        const movies = await MovieModel.find().lean();
        movies.forEach(m => {
            addId(m);
            if (m.imageName) m.imageName = appConfig.imagesWebPath + m.imageName;
        });
        return movies;
    }

    public async getOneMovie(id: string) {
        const movie = await MovieModel.findById(id).lean();
        if (!movie) throw new NotFoundError(`id ${id} not found.`);
        addId(movie);
        if (movie.imageName) movie.imageName = appConfig.imagesWebPath + movie.imageName;
        return movie;
    }

    // movie here is req.body — a plain object, not a Mongoose Document.
    // We use Partial<IMovieModel> to say "same fields, but it's not a real document".
    public async addMovie(movie: Partial<IMovieModel>) {

        // Save image to disk and get the saved image name:
        const imageName = movie.image ? await fileSaver.add(movie.image) : null;

        // Mongoose validates according to the schema rules on create:
        const dbMovie = await MovieModel.create({
            title: movie.title,
            year: movie.year,
            genre: movie.genre,
            director: movie.director,
            rating: movie.rating,
            description: movie.description,
            imageName: imageName
        });

        const result = dbMovie.toJSON();
        addId(result);
        if (result.imageName) result.imageName = appConfig.imagesWebPath + result.imageName;
        return result;
    }

    public async updateMovie(movie: Partial<IMovieModel> & { _id: string }) {

        // Update image:
        const oldImageName = await this.getImageName(movie._id);
        const newImageName = movie.image ? await fileSaver.update(oldImageName, movie.image) : oldImageName;

        // { new: true, runValidators: true } — return updated doc + run schema validation on update:
        const dbMovie = await MovieModel.findByIdAndUpdate(movie._id, {
            title: movie.title,
            year: movie.year,
            genre: movie.genre,
            director: movie.director,
            rating: movie.rating,
            description: movie.description,
            imageName: newImageName
        }, { new: true, runValidators: true }).lean();

        if (!dbMovie) throw new NotFoundError(`id ${movie._id} not found.`);
        addId(dbMovie);
        if (dbMovie.imageName) dbMovie.imageName = appConfig.imagesWebPath + dbMovie.imageName;
        return dbMovie;
    }

    public async deleteMovie(id: string): Promise<void> {
        const oldImageName = await this.getImageName(id);
        const result = await MovieModel.findByIdAndDelete(id);
        if (!result) throw new NotFoundError(`id ${id} not found.`);
        await fileSaver.delete(oldImageName);
    }

    private async getImageName(id: string): Promise<string> {
        const movie = await MovieModel.findById(id).select("imageName").lean();
        if (!movie) return null;
        return movie.imageName;
    }

}

export const movieService = new MovieService();
