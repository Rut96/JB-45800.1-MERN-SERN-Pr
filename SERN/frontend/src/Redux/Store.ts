
import { configureStore } from "@reduxjs/toolkit";
import type { MovieModel } from "../Models/MovieModel";
import { movieSlice } from "./MovieSlice";
import type { UserModel } from "../Models/UserModel";
import { userSlice } from "./UserSlice";

// AppState - The "shape" of that database
// This is just a TypeScript type that describes what's inside the store. 
// It says: "our store has one property called movies, which is an array of 
// MovieModel." It exists only for TypeScript - so the compiler can help you 
// avoid mistakes.

export type AppState = { 
    movies: MovieModel[];
    user: UserModel;
};

export const store = configureStore<AppState>({
    reducer: {                      // Reducer - The "rules" for how data changes
        movies: movieSlice.reducer,
        user: userSlice.reducer
    },
});
