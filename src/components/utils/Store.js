import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";      // default import = reducer
// import {cartSlice} from "./cartSlice";

export const store = configureStore({
    reducer: {
        cart: cartReducer               // use reducer, not slice object
        // cart: cartSlice.reducer	    // ✅ Correct (manual)
    }
})