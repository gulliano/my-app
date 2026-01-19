import { createSlice } from '@reduxjs/toolkit';

// 
const initialState = {
    value : 0 ,
}

//
export const counterSlice = createSlice({
    name : 'counter',
    initialState,
    reducers : {
        increment:( state )=>{
            // 
            console.log("cliqué")

            state.value += 1
        },
        decrement:()=>{
            // 
        },

        
    }
})

export const {increment, decrement } = counterSlice.actions ;
export default counterSlice.reducer ;
