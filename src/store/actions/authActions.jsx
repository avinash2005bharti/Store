import {
    LocalAPI,
} from "../../api/api";

import {

    loginSuccess,

    logoutSuccess,

} from "../reducer/AuthReducer";

// LOGIN

export const loginUser =
    (
        email,
        password,
        navigate
    ) =>
    async (dispatch) => {

        try {

            const res =
                await LocalAPI.get(
                    "/users"
                );

            console.log(
                "ALL USERS:",
                res.data
            );

            const user =
                res.data.find(
                    (u) => {

                        return (

                            String(
                                u.email
                            )
                                .trim()
                                .toLowerCase()

                            ===

                            String(
                                email
                            )
                                .trim()
                                .toLowerCase()

                            &&

                            String(
                                u.password
                            )
                                .trim()

                            ===

                            String(
                                password
                            )
                                .trim()
                        );
                    }
                );

            console.log(
                "MATCHED USER:",
                user
            );

            if (!user) {

                alert(
                    "Invalid Credentials"
                );

                return;
            }

            dispatch(
                loginSuccess(
                    user
                )
            );

            localStorage.setItem(

                "user",

                JSON.stringify(
                    user
                )
            );

            alert(
                user.isAdmin
                    ? "Admin Login Successful"
                    : "Login Successful"
            );

            navigate("/");

        } catch (error) {

            console.log(
                error
            );

            alert(
                "Server Error"
            );
        }
};

// REGISTER

export const registerUser =
    (
        formData,
        navigate
    ) =>
    async () => {

        try {

            const res =
                await LocalAPI.get(
                    "/users"
                );

            const existingUser =
                res.data.find(
                    (user) =>

                        String(
                            user.email
                        )
                            .trim()
                            .toLowerCase()

                        ===

                        String(
                            formData.email
                        )
                            .trim()
                            .toLowerCase()
                );

            if (
                existingUser
            ) {

                alert(
                    "User already exists"
                );

                return;
            }

            const newUser = {

                username:
                    formData.username,

                email:
                    formData.email,

                password:
                    formData.password,

                confirmPassword:
                    formData.confirmPassword,

                isAdmin:
                    false,
            };

            await LocalAPI.post(
                "/users",
                newUser
            );

            alert(
                "Registration Successful"
            );

            navigate(
                "/login"
            );

        } catch (error) {

            console.log(
                error
            );
        }
};

// LOGOUT

export const logoutUser =
    (navigate) =>
    (dispatch) => {

        dispatch(
            logoutSuccess()
        );

        localStorage.removeItem(
            "user"
        );

        navigate(
            "/login"
        );
};