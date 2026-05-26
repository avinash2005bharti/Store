import {
    configureStore,
} from "@reduxjs/toolkit";

import AuthReducer
from "./reducer/AuthReducer";

import CartReducer
from "./reducer/cartReducer";

import productReducer
from "./reducer/productReducer";

const Store = configureStore({

    reducer: {

        auth:
            AuthReducer,

        cart:
            CartReducer,

        products:
            productReducer,
    },
});

export default Store;