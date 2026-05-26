import React from "react";

import "./CartCart.css";

import {
    useDispatch,
} from "react-redux";

import {
    addCartSuccess,
    removeCartSuccess,
} from "../store/reducer/cartReducer";

const CartCard = ({ item }) => {

    const dispatch = useDispatch();

    const increaseQty = () => {

        dispatch(
            addCartSuccess(item)
        );
    };

    const decreaseQty = () => {

        if (item.quantity > 1) {

            dispatch(
                removeCartSuccess(item.id)
            );
        }
    };

    const removeItem = () => {

        dispatch(
            removeCartSuccess(item.id)
        );
    };

    return (

        <div className="cart-card">

            <img
                src={item.image}
                alt={item.title}
            />

            <div className="cart-info">

                <h3>
                    {item.title}
                </h3>

                <p>
                    ₹{item.price}
                </p>

                <p>
                    Quantity: {item.quantity}
                </p>

            </div>

            <div className="cart-actions">

                <button onClick={decreaseQty}>
                    -
                </button>

                <button onClick={increaseQty}>
                    +
                </button>

                <button onClick={removeItem}>
                    Remove
                </button>

            </div>

        </div>
    );
};

export default CartCard;