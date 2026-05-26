import React, {
    useState,
} from "react";

import "./Settings.css";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    useNavigate,
} from "react-router-dom";

import {
    LocalAPI,
} from "../api/api";

import {
    loginSuccess,
} from "../store/reducer/AuthReducer";

const Settings = () => {

    const dispatch =
        useDispatch();

    const navigate =
        useNavigate();

    const user =
        useSelector(
            (state) =>
                state.auth.user
        );

    const [formData,
        setFormData] =
        useState({

            name:
                user?.name || "",

            username:
                user?.username || "",

            email:
                user?.email || "",

            password:
                user?.password || "",

            profileImage:
                user?.profileImage || "",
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
        async (e) => {

        e.preventDefault();

        try {

            const updatedUser = {

                ...user,

                ...formData,
            };

            await LocalAPI.put(

                `/users/${user.id}`,

                updatedUser
            );

            dispatch(
                loginSuccess(
                    updatedUser
                )
            );

            localStorage.setItem(

                "user",

                JSON.stringify(
                    updatedUser
                )
            );

            alert(
                "Profile Updated"
            );

            navigate("/");

        } catch (error) {

            console.log(
                error
            );
        }
    };

    if (!user) {

        return (
            <h1>
                Please Login
            </h1>
        );
    }

    return (

        <div className="settings-page">

            <form
                className="settings-form"
                onSubmit={
                    submitHandler
                }
            >

                <h1>
                    Settings
                </h1>

                <input
                    type="text"
                    placeholder="Full Name"
                    name="name"
                    value={
                        formData.name
                    }
                    onChange={
                        changeHandler
                    }
                />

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
                    type="text"
                    placeholder="Profile Image URL"
                    name="profileImage"
                    value={
                        formData.profileImage
                    }
                    onChange={
                        changeHandler
                    }
                />

                {
                    formData.profileImage && (

                        <img
                            src={
                                formData.profileImage
                            }
                            alt="profile"
                            className="preview-img"
                        />
                    )
                }

                <button
                    type="submit"
                >
                    Save Changes
                </button>

            </form>

        </div>
    );
};

export default Settings;