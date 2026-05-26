import React from "react";

import {
    BrowserRouter,
} from "react-router-dom";

import Nav from "./components/Nav";

import MainRoutes from "./routes/MainRoutes";

const App = () => {

    return (

        <BrowserRouter>

            <Nav />

            <MainRoutes />

        </BrowserRouter>
    );
};

export default App;