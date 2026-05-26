import React from "react";

import {
    useSelector,
} from "react-redux";

import {
    useNavigate,
} from "react-router-dom";

import "./Cart.css";

import CartCard from "../components/CartCard";

const Cart = () => {

    const navigate =
        useNavigate();

    const cartItems =
        useSelector(
            (state) =>
                state.cart.cart || []
        );

    const total =
        cartItems.reduce(

            (acc, item) =>

                acc +
                item.price *
                item.quantity,

            0
        );

    const buyNowHandler =
        () => {

        navigate(
            "/payment"
        );
    };

    return (

        <div className="cart-page">

            <h1>
                My Cart
            </h1>

            {
                cartItems.length === 0 ? (

                    <h3 className="empty">

                        Cart is empty

                    </h3>

                ) : (

                    cartItems.map(
                        (item) => (

                            <CartCard
                                key={
                                    item.id
                                }

                                item={
                                    item
                                }
                            />
                        )
                    )
                )
            }

            <div className="total">

                <h2>

                    Total: ₹
                    {total.toFixed(2)}

                </h2>

                {
                    cartItems.length > 0 && (

                        <button
                            className="buy-btn"
                            onClick={
                                buyNowHandler
                            }
                        >
                            Buy Now
                        </button>
                    )
                }

            </div>

        </div>
    );
};

export default Cart;