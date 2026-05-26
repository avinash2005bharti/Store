import {
    createSlice,
    createAsyncThunk,
} from "@reduxjs/toolkit";

import {
    FakeStoreAPI,
} from "../../api/api";

// FETCH PRODUCTS

export const fetchProducts =
    createAsyncThunk(

        "products/fetchProducts",

        async () => {

            const res =
                await FakeStoreAPI.get(
                    "/products"
                );

            return res.data;
        }
    );

const productSlice =
    createSlice({

        name:
            "products",

        initialState: {

            items: [],

            loading:
                false,
        },

        reducers: {

            addProduct:
                (
                    state,
                    action
                ) => {

                    state.items.unshift(
                        action.payload
                    );
                },

            deleteProduct:
                (
                    state,
                    action
                ) => {

                    state.items =
                        state.items.filter(
                            (
                                item
                            ) =>

                                item.id !==
                                action.payload
                        );
                },
        },

        extraReducers:
            (builder) => {

                builder

                    .addCase(
                        fetchProducts.pending,

                        (
                            state
                        ) => {

                            state.loading =
                                true;
                        }
                    )

                    .addCase(
                        fetchProducts.fulfilled,

                        (
                            state,
                            action
                        ) => {

                            state.loading =
                                false;

                            // KEEP CUSTOM PRODUCTS

                            const customProducts =
                                state.items.filter(
                                    (
                                        p
                                    ) =>

                                        p.id >
                                        1000
                                );

                            state.items =
                                [

                                    ...customProducts,

                                    ...action.payload,
                                ];
                        }
                    )

                    .addCase(
                        fetchProducts.rejected,

                        (
                            state
                        ) => {

                            state.loading =
                                false;
                        }
                    );
            },
    });

export const {

    addProduct,

    deleteProduct,

} =
    productSlice.actions;

export default
productSlice.reducer;