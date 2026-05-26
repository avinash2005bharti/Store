import {
    createSlice,
} from "@reduxjs/toolkit";

const CartSlice = createSlice({

    name:"cart",

    initialState:{

        cart:[],
    },

    reducers:{

        addCartSuccess:(
            state,
            action
        ) => {

            const existingItem =
                state.cart.find(
                    (item)=>

                        item.id ===
                        action.payload.id
                );

            if(existingItem){

                existingItem.quantity += 1;

            }else{

                state.cart.push({

                    ...action.payload,

                    quantity:1,
                });
            }
        },

        removeCartSuccess:(
            state,
            action
        ) => {

            state.cart =
                state.cart.filter(
                    (item)=>

                        item.id !==
                        action.payload
                );
        },

        clearCartSuccess:(
            state
        ) => {

            state.cart = [];
        },
    },
});

export const {

    addCartSuccess,

    removeCartSuccess,

    clearCartSuccess,

} = CartSlice.actions;

export default CartSlice.reducer;