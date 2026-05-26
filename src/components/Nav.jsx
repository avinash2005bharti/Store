import React from "react";

import "./Nav.css";

import {
    Link,
    useNavigate,
} from "react-router-dom";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    logoutUser,
} from "../store/actions/authActions";

const Nav = () => {

    const navigate =
        useNavigate();

    const dispatch =
        useDispatch();

    const user =
        useSelector(
            (state) =>
                state.auth.user
        );

    const cartItems =
        useSelector(
            (state) =>
                state.cart.cart || []
        );

    const logoutHandler =
        () => {

        dispatch(
            logoutUser(
                navigate
            )
        );
    };

    return (

        <nav className="navbar">

            <div className="logo">

                MyStore

            </div>

            <div className="nav-links">

                <Link to="/">
                    Home
                </Link>

                <Link to="/cart">

                    Cart (
                    {cartItems.length}
                    )

                </Link>

                {
                    user?.isAdmin && (

                        <Link to="/add-product">

                            Add Product

                        </Link>
                    )
                }

                {
                    user ? (

                        <>

                            <Link
                                to="/settings"
                            >
                                Settings
                            </Link>

                            {
                                user.profileImage && (

                                    <img
                                        src={
                                            user.profileImage
                                        }
                                        alt="profile"
                                        className="nav-profile"
                                    />
                                )
                            }

                            <span className="role">

                                {
                                    user.username
                                }

                                {" ("}

                                {
                                    user.isAdmin
                                        ? "Admin"
                                        : "User"
                                }

                                {")"}

                            </span>

                            <button
                                onClick={
                                    logoutHandler
                                }
                            >
                                Logout
                            </button>

                        </>

                    ) : (

                        <Link to="/login">

                            Login

                        </Link>
                    )
                }

            </div>

        </nav>
    );
};

export default Nav;