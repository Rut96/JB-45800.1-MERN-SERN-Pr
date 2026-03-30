import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { UserModel } from "../Models/UserModel";

// init user on login and on register
export function initUser(currentState: UserModel, action: PayloadAction<UserModel>): UserModel  {
    const newState = action.payload;  
    return newState;
}

export function logoutUser(currentState: UserModel, action: PayloadAction): UserModel  {
    const newState: UserModel = null;  
    return newState;
}

export const userSlice = createSlice({
    name: "user",
    initialState: null,
    reducers: {initUser, logoutUser}
});


export const userActions = userSlice.actions;