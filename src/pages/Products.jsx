import React, {
    useEffect,
    useState,
} from "react";

import "./Products.css";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    fetchProducts,
} from "../store/reducer/productReducer";

import ProductCard from "../components/ProductCard";

const Products = () => {

    const dispatch =
        useDispatch();

    const {
        items: products,
        loading,
    } = useSelector(
        (state) =>
            state.products
    );

    const [search,
        setSearch] =
        useState("");

    const [sort,
        setSort] =
        useState("");

    const [category,
        setCategory] =
        useState("all");

    const [currentPage,
        setCurrentPage] =
        useState(1);

    // 8 products per page
    const productsPerPage = 8;

    useEffect(() => {

        dispatch(
            fetchProducts()
        );

    }, [dispatch]);

    // Reset to page 1
    useEffect(() => {

        setCurrentPage(1);

    }, [
        search,
        sort,
        category,
    ]);

    // FILTER

    let filteredProducts =
        products.filter(
            (product) => {

                const searchMatch =
                    product.title
                        ?.toLowerCase()
                        .includes(
                            search.toLowerCase()
                        );

                const categoryMatch =
                    category ===
                    "all"

                        ? true

                        : product.category ===
                          category;

                return (
                    searchMatch &&
                    categoryMatch
                );
            }
        );

    // SORT

    if (sort === "low") {

        filteredProducts =
            [...filteredProducts]
                .sort(
                    (a, b) =>
                        a.price -
                        b.price
                );
    }

    if (sort === "high") {

        filteredProducts =
            [...filteredProducts]
                .sort(
                    (a, b) =>
                        b.price -
                        a.price
                );
    }

    // PAGINATION

    const totalPages =
        Math.ceil(
            filteredProducts.length /
            productsPerPage
        );

    const lastIndex =
        currentPage *
        productsPerPage;

    const firstIndex =
        lastIndex -
        productsPerPage;

    const currentProducts =
        filteredProducts.slice(
            firstIndex,
            lastIndex
        );

    return (

        <div className="products-page">

            <h1>
                Products
            </h1>

            {/* CONTROLS */}

            <div className="controls">

                <input
                    type="text"
                    placeholder="Search Product"
                    value={search}
                    onChange={(e)=>

                        setSearch(
                            e.target.value
                        )
                    }
                />

                <select
                    value={sort}
                    onChange={(e)=>

                        setSort(
                            e.target.value
                        )
                    }
                >

                    <option value="">
                        Sort
                    </option>

                    <option value="low">
                        Low To High
                    </option>

                    <option value="high">
                        High To Low
                    </option>

                </select>

                <select
                    value={category}
                    onChange={(e)=>

                        setCategory(
                            e.target.value
                        )
                    }
                >

                    <option value="all">
                        All Category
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

                    <option value="custom">
                        Custom Products
                    </option>

                </select>

            </div>

            {/* PRODUCTS */}

            {
                loading ? (

                    <h2>
                        Loading...
                    </h2>

                ) : (

                    <div className="products-grid">

                        {
                            currentProducts
                                .length === 0 ? (

                                <h2>
                                    No Products Found
                                </h2>

                            ) : (

                                currentProducts.map(
                                    (
                                        product
                                    ) => (

                                        <ProductCard
                                            key={
                                                product.id
                                            }

                                            product={
                                                product
                                            }
                                        />
                                    )
                                )
                            )
                        }

                    </div>
                )
            }

            {/* PAGINATION */}

            <div className="pagination">

                <button
                    disabled={
                        currentPage === 1
                    }

                    onClick={()=>

                        setCurrentPage(
                            currentPage - 1
                        )
                    }
                >
                    Prev
                </button>

                {
                    Array.from(
                        {
                            length:
                                totalPages,
                        },

                        (_, index) => (

                            <button
                                key={
                                    index
                                }

                                className={
                                    currentPage ===
                                    index + 1
                                        ? "active"
                                        : ""
                                }

                                onClick={()=>

                                    setCurrentPage(
                                        index + 1
                                    )
                                }
                            >
                                {index + 1}
                            </button>
                        )
                    )
                }

                <button
                    disabled={
                        currentPage ===
                        totalPages
                    }

                    onClick={()=>

                        setCurrentPage(
                            currentPage + 1
                        )
                    }
                >
                    Next
                </button>

            </div>

        </div>
    );
};

export default Products;