import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

let initialState ={
    posts:[],
    loading:false,
    error:null
}
export let Fetchposts=createAsyncThunk("fetch/Product",async ()=>{
console.log("------")
    const response= await axios.get("https://jsonplaceholder.typicode.com/posts");

    return response.data;

})

let postSlice=createSlice({
    name:"posts",
    initialState,
    reducers:{},
        extraReducers: (builder) => {
      builder
        .addCase(Fetchposts.pending, (state) => {
          state.loading = true;
        })
        .addCase(Fetchposts.fulfilled, (state, action) => {
          state.loading = false;
          state.posts = action.payload;
        })
        .addCase(Fetchposts.rejected, (state, action) => {
          state.loading = false ;
          state.error = action.error.message;
        });

    },
})

export default postSlice.reducer