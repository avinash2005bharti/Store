import React, {
    useState,
} from "react";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    addProduct,
} from "../store/reducer/productReducer";

import "./AddProduct.css";

const AddProduct = () => {

    const dispatch =
        useDispatch();

    const user =
        useSelector(
            (state) =>
                state.auth.user
        );

    const [title,
        setTitle] =
        useState("");

    const [price,
        setPrice] =
        useState("");

    const [image,
        setImage] =
        useState("");

    const [category,
        setCategory] =
        useState("");

    const submitHandler =
        (e) => {

        e.preventDefault();

        const newProduct = {

            id:
                Date.now(),

            title,

            price:
                Number(price),

            image,

            category:
                category ||
                "custom",
        };

        dispatch(
            addProduct(
                newProduct
            )
        );

        alert(
            "Product Added Successfully"
        );

        setTitle("");
        setPrice("");
        setImage("");
        setCategory("");
    };

    if (
        !user?.isAdmin
    ) {

        return (
            <h1>
                Access Denied
            </h1>
        );
    }

    return (

        <div className="add-product-page">

            <form
                className="product-form"
                onSubmit={
                    submitHandler
                }
            >

                <h1>
                    Add Product
                </h1>

                <input
                    type="text"
                    placeholder="Product Title"
                    value={title}
                    onChange={(e)=>

                        setTitle(
                            e.target.value
                        )
                    }
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e)=>

                        setPrice(
                            e.target.value
                        )
                    }
                    required
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e)=>

                        setImage(
                            e.target.value
                        )
                    }
                    required
                />

                <select
                    value={category}
                    onChange={(e)=>

                        setCategory(
                            e.target.value
                        )
                    }
                    required
                >

                    <option value="">
                        Select Category
                    </option>

                    <option value="electronics">
                        Electronics
                    </option>

                    <option value="jewelery">
                        Jewelery
                    </option>

                    <option value="men's clothing">
                        Men's Clothing
                    </option>

                    <option value="women's clothing">
                        Women's Clothing
                    </option>

                </select>

                <button
                    type="submit"
                >
                    Add Product
                </button>

            </form>

        </div>
    );
};

export default AddProduct;