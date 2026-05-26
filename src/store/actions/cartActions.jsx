import {

    addCartSuccess,

    removeCartSuccess,

    clearCartSuccess,

} from "../reducer/cartReducer";

// ADD TO CART

export const addToCart =
    (product) =>
    (dispatch) => {

        dispatch(
            addCartSuccess(product)
        );

        alert(
            "Product Added To Cart"
        );
};

// REMOVE FROM CART

export const removeFromCart =
    (id) =>
    (dispatch) => {

        dispatch(
            removeCartSuccess(id)
        );
};

// CLEAR CART

export const clearCart =
    () =>
    (dispatch) => {

        dispatch(
            clearCartSuccess()
        );
};