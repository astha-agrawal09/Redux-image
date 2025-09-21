import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/UserSlice"



// Named export 
export const myStoreObject = configureStore({
    reducer: {user: userReducer}
});