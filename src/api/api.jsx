import axios from "axios";

// JSON SERVER API
export const LocalAPI =
    axios.create({

        baseURL:
            "http://localhost:3000",
    });

// FAKE STORE API
export const FakeStoreAPI =
    axios.create({

        baseURL:
            "https://fakestoreapi.com",
    });