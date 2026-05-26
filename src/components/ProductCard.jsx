import React from "react";

import "./ProductCard.css";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    useNavigate,
} from "react-router-dom";

import {
    addToCart,
} from "../store/actions/cartActions";

import {
    deleteProduct,
} from "../store/reducer/productReducer";

const ProductCard = ({
    product,
}) => {

    const dispatch =
        useDispatch();

    const navigate =
        useNavigate();

    const user =
        useSelector(
            (state) =>
                state.auth.user
        );

    const addCartHandler =
        () => {

        // LOGIN CHECK

        if (!user) {

            alert(
                "Please Login First"
            );

            navigate(
                "/login"
            );

            return;
        }

        dispatch(
            addToCart(
                product
            )
        );
    };

    const viewHandler =
        () => {

        // LOGIN CHECK

        if (!user) {

            alert(
                "Please Login First"
            );

            navigate(
                "/login"
            );

            return;
        }

        // FOR NOW
        // Later we can make
        // product details page

        alert(
            `Viewing: ${product.title}`
        );
    };

    const deleteHandler =
        () => {

        dispatch(
            deleteProduct(
                product.id
            )
        );
    };

    return (

        <div className="product-card">

            <img
                src={
                    product.image
                }
                alt={
                    product.title
                }
            />

            <h3>
                {
                    product.title
                }
            </h3>

            <p className="price">

                ₹
                {product.price}

            </p>

            <div className="btn-container">

                <button
                    className="view-btn"
                    onClick={
                        viewHandler
                    }
                >
                    View
                </button>

                <button
                    className="cart-btn"
                    onClick={
                        addCartHandler
                    }
                >
                    Add To Cart
                </button>

                {
                    user?.isAdmin && (

                        <button
                            className="delete-btn"
                            onClick={
                                deleteHandler
                            }
                        >
                            Delete
                        </button>
                    )
                }

            </div>

        </div>
    );
};

export default ProductCard;