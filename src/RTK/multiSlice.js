import { createSlice } from "@reduxjs/toolkit";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


const counterSlice = createSlice({
    name:'counter',
    initialState : {
        value:0
    },
    reducers:{
        increment:(state) => {
            state.value += 1
        },
        decrement:(state) => {
            state.value -= 1
        },
        incrementByAmount:(state,action) => {
            state.value += action.payload
        }
    }
})

 export const apiSlice = createApi({
    reducerPath:'api',
    baseQuery: fetchBaseQuery({
        baseUrl:'https://jsonplaceholder.typicode.com/'
    }),
    endpoints:(builder) => ({
        getPosts:builder.query({
            query:() => 'posts'
        })
    })
})

export const {useGetPostsQuery} = apiSlice;
export const {increment,decrement,incrementByAmount} = counterSlice.actions
export default counterSlice.reducer