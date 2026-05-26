import {
    createSlice,
} from "@reduxjs/toolkit";

const savedUser =
    JSON.parse(
        localStorage.getItem("user")
    ) || null;

const AuthSlice = createSlice({

    name: "auth",

    initialState: {

        user: savedUser,
    },

    reducers: {

        loginSuccess: (
            state,
            action
        ) => {

            state.user =
                action.payload;
        },

        logoutSuccess: (
            state
        ) => {

            state.user = null;
        },
    },
});

export const {

    loginSuccess,

    logoutSuccess,

} = AuthSlice.actions;

export default AuthSlice.reducer;