import React, {
    useState,
} from "react";

import "./Payment.css";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    useNavigate,
} from "react-router-dom";

import {
    clearCartSuccess,
} from "../store/reducer/CartReducer";

const Payment = () => {

    const dispatch =
        useDispatch();

    const navigate =
        useNavigate();

    const cartItems =
        useSelector(
            (state) =>
                state.cart.cart
        );

    const total =
        cartItems.reduce(

            (acc, item) =>

                acc +
                item.price *
                item.quantity,

            0
        );

    const [method,
        setMethod] =
        useState("UPI");

    const [loading,
        setLoading] =
        useState(false);

    const paymentHandler =
        () => {

        setLoading(
            true
        );

        setTimeout(() => {

            dispatch(
                clearCartSuccess()
            );

            alert(
                "Payment Successful 🎉"
            );

            navigate("/");

        }, 2000);
    };

    return (

        <div className="payment-page">

            <div className="payment-card">

                <h1>
                    Payment Gateway
                </h1>

                <h2>

                    Total:
                    ₹
                    {total.toFixed(2)}

                </h2>

                <div className="payment-methods">

                    <label>

                        <input
                            type="radio"
                            checked={
                                method ===
                                "UPI"
                            }
                            onChange={()=>

                                setMethod(
                                    "UPI"
                                )
                            }
                        />

                        UPI

                    </label>

                    <label>

                        <input
                            type="radio"
                            checked={
                                method ===
                                "Card"
                            }
                            onChange={()=>

                                setMethod(
                                    "Card"
                                )
                            }
                        />

                        Card

                    </label>

                    <label>

                        <input
                            type="radio"
                            checked={
                                method ===
                                "COD"
                            }
                            onChange={()=>

                                setMethod(
                                    "COD"
                                )
                            }
                        />

                        Cash On Delivery

                    </label>

                </div>

                {
                    method ===
                    "UPI" && (

                        <input
                            type="text"
                            placeholder="Enter UPI ID"
                        />
                    )
                }

                {
                    method ===
                    "Card" && (

                        <>

                            <input
                                type="text"
                                placeholder="Card Number"
                            />

                            <input
                                type="text"
                                placeholder="Card Holder Name"
                            />

                            <input
                                type="text"
                                placeholder="CVV"
                            />

                        </>
                    )
                }

                <button
                    onClick={
                        paymentHandler
                    }

                    disabled={
                        loading
                    }
                >

                    {
                        loading
                            ? "Processing..."
                            : "Pay Now"
                    }

                </button>

            </div>

        </div>
    );
};

export default Payment;