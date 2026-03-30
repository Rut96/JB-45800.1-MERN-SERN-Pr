import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MovieModel } from "../Models/MovieModel";

// Init entire Movies once: 
export function initMovies(currentState: MovieModel[], action: PayloadAction<MovieModel[]>): MovieModel[] {
    const newState = action.payload; // Given Movies are the new state.
    return newState; // Return the new state.
}

// Add Movie to global state: 
export function addMovie(currentState: MovieModel[], action: PayloadAction<MovieModel>): MovieModel[] {
    // currentState.push(action.payload); // Current State-אסור לשנות בצורה ישירה את ה
    const newState = [...currentState]; // Duplicate current state.
    newState.push(action.payload); // Add Movie.
    return newState; // Return the new state.
}

// Update Movie in global state: 
export function updateMovie(currentState: MovieModel[], action: PayloadAction<MovieModel>): MovieModel[] {

    const newState = [...currentState]; // Duplicate current state.
    const index = newState.findIndex(p => p.id == action.payload.id); // Locate index.
    newState[index] = action.payload; // Update - replace old Movie with given Movie.
    return newState; // Return the new state.
}

// Delete Movie from global state: 
export function deleteMovie(currentState: MovieModel[], action: PayloadAction<number | string>): MovieModel[] {
    const newState = [...currentState]; // Duplicate current state.
    const index = newState.findIndex(p => p.id == action.payload); // Locate index.
    newState.splice(index, 1); // Delete given Movie.
    return newState; // Return the new state.
}

// Clear all Movies from global state: 
export function clearMovies(currentState: MovieModel[], action: PayloadAction): MovieModel[] {
    return [];
} 


// Reducer - The "rules" for how data changes
// A reducer is a pure function that takes:
// - currentState - what the data looks like NOW
// - action - what happened (the "message")
// And returns the new state. It's like a recipe: 
// "If someone adds a movie, take the current list, copy it, add the new movie, return the new list."
export const movieSlice = createSlice({ // createSlice - A shortcut that bundles everything
    name: "Movies",
    initialState: [],
    reducers: { initMovies, addMovie, updateMovie, deleteMovie, clearMovies }
});


// Action creator
// creates this action object (from explaining) automatically 
export const movieActions = movieSlice.actions;
