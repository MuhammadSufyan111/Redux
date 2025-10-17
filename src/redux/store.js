import { configureStore } from "@reduxjs/toolkit";
import postReducer from './productslice'

let store=configureStore({
    reducer:{
        posts:postReducer
    }


})

export default store