// init, add, delete, update

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MovieModel } from "../Models/MovieModel";

export function initMovies(currentState: MovieModel[], action: PayloadAction<MovieModel[]>): MovieModel[] {
    const newState = action.payload;
    return newState;
}

export function addMovie(currentState: MovieModel[], action: PayloadAction<MovieModel>): MovieModel[] {
    const newState = [...currentState];
    newState.push(action.payload);
    return newState;
}

export function updateMovie(currentState: MovieModel[], action: PayloadAction<MovieModel>): MovieModel[] {
    const newState = [...currentState];
    const index = newState.findIndex(m => m.id === action.payload.id);
    if (index !== -1) {
        newState[index] = action.payload;
    }
    return newState;
}

export function deleteMovie(currentState: MovieModel[], action: PayloadAction<number>): MovieModel[] {
    const newState = [...currentState];
    const index = newState.findIndex(m => m.id === action.payload);
    if (index !== -1) {
        newState.splice(index, 1);
    }
    return newState;
}

export const movieSlice = createSlice({
    name: "movies",
    initialState: [] as MovieModel[],
    reducers: {
        initMovies,
        addMovie,
        updateMovie,
        deleteMovie
    }
});

export const movieActions = movieSlice.actions;