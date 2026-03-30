import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserModel } from "../Models/UserModel";

export function initUser(currentState: UserModel, action: PayloadAction<UserModel>): UserModel {
    const newState = action.payload;
    return newState;
}

export function logoutUser(currentState: UserModel, action: PayloadAction<UserModel>): UserModel {
    const newState: UserModel = null;
    return newState;
}

export const userSlice = createSlice({
    name: "user",
    initialState: null as UserModel,
    reducers: {
        initUser,
        logoutUser
    }
});

export const userActions = userSlice.actions;