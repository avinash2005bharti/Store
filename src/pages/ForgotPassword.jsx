import React, {
    useState,
} from "react";

import "./ForgotPass.css";

import {
    LocalAPI,
} from "../api/api";

const ForgotPassword = () => {

    const [email,
        setEmail] =
        useState("");

    const submitHandler =
        async (e) => {

        e.preventDefault();

        try {

            const res =
                await LocalAPI.get(
                    "/users"
                );

            const user =
                res.data.find(
                    (u) =>

                        u.email
                            .trim()
                            .toLowerCase() ===

                        email
                            .trim()
                            .toLowerCase()
                );

            if (!user) {

                alert(
                    "User Not Found"
                );

                return;
            }

            alert(
                `Password: ${user.password}`
            );

        } catch (error) {

            console.log(
                error
            );
        }
    };

    return (

        <div className="forgot-page">

            <form
                className="forgot-form"
                onSubmit={
                    submitHandler
                }
            >

                <h1>
                    Forgot Password
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e)=>

                        setEmail(
                            e.target.value
                        )
                    }
                />

                <button
                    type="submit"
                >
                    Recover Password
                </button>

            </form>

        </div>
    );
};

export default ForgotPassword;