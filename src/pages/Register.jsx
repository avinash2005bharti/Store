import React, {
    useState,
} from "react";

import "./Register.css";

import {
    useDispatch,
} from "react-redux";

import {
    useNavigate,
} from "react-router-dom";

import {
    registerUser,
} from "../store/actions/authActions";

const Register = () => {

    const dispatch =
        useDispatch();

    const navigate =
        useNavigate();

    const [formData,
        setFormData] =
        useState({

            username:"",

            email:"",

            password:"",

            confirmPassword:"",
        });

    const changeHandler =
        (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,
        });
    };

    const submitHandler =
        (e) => {

        e.preventDefault();

        if(
            formData.password !==
            formData.confirmPassword
        ){

            alert(
                "Passwords do not match"
            );

            return;
        }

        dispatch(

            registerUser(

                formData,

                navigate
            )
        );
    };

    return (

        <div className="register-page">

            <form
                className="register-form"
                onSubmit={
                    submitHandler
                }
            >

                <h1>
                    Register
                </h1>

                <input
                    type="text"
                    placeholder="Username"
                    name="username"
                    value={
                        formData.username
                    }
                    onChange={
                        changeHandler
                    }
                />

                <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={
                        formData.email
                    }
                    onChange={
                        changeHandler
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={
                        formData.password
                    }
                    onChange={
                        changeHandler
                    }
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    name="confirmPassword"
                    value={
                        formData.confirmPassword
                    }
                    onChange={
                        changeHandler
                    }
                />

                <button type="submit">

                    Register

                </button>

            </form>

        </div>
    );
};

export default Register;