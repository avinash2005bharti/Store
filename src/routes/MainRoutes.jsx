import React from "react";

import {
    Routes,
    Route,
} from "react-router-dom";

import Products from "../pages/Products";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Cart from "../pages/Cart";
import ForgotPassword from "../pages/ForgotPassword";
import AddProduct from "../pages/AddProduct";
import Settings from "../pages/Settings";
import Payment from "../pages/Payment";

const MainRoutes = () => {

    return (

        <Routes>

            <Route
                path="/"
                element={<Products />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/forgot"
                element={<ForgotPassword />}
            />

            <Route
                path="/cart"
                element={<Cart />}
            />

            <Route
                path="/payment"
                element={<Payment />}
            />

            <Route
                path="/add-product"
                element={<AddProduct />}
            />

            <Route
                path="/settings"
                element={<Settings />}
            />

        </Routes>
    );
};

export default MainRoutes;