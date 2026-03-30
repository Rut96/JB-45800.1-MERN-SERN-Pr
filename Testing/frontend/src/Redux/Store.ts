import { configureStore } from "@reduxjs/toolkit"
import type { MovieModel } from "../Models/MovieModel"
import { movieSlice } from "./MovieSlice"
import type { UserModel } from "../Models/UserModel"
import { userSlice } from "./UserSlice"

export type AppState = {
    movies: MovieModel[],
    user: UserModel
}

export const store = configureStore({
    reducer: {
        movies: movieSlice.reducer,
        user: userSlice.reducer
    }
})

