import React, {
    useState,
} from "react";

import "./Login.css";

import {
    useDispatch,
} from "react-redux";

import {
    useNavigate,
    Link,
} from "react-router-dom";

import {
    loginUser,
} from "../store/actions/authActions";

const Login = () => {

    const dispatch =
        useDispatch();

    const navigate =
        useNavigate();

    const [email,
        setEmail] =
        useState("");

    const [password,
        setPassword] =
        useState("");

    const submitHandler =
        (e) => {

        e.preventDefault();

        dispatch(

            loginUser(

                email,

                password,

                navigate
            )
        );
    };

    return (

        <div className="login-page">

            <form
                className="login-form"
                onSubmit={
                    submitHandler
                }
            >

                <h1>
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>

                        setEmail(
                            e.target.value
                        )
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>

                        setPassword(
                            e.target.value
                        )
                    }
                />

                <button type="submit">

                    Login

                </button>

                <Link to="/forgot">

                    Forgot Password?

                </Link>

                <Link to="/register">

                    Create Account

                </Link>

            </form>

        </div>
    );
};

export default Login;