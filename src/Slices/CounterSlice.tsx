import { createSlice } from "@reduxjs/toolkit";
// interface CounterState{
//     value:number
// }
// const initialState: CounterState = {
//     value:0
// }
export const CounterSlice = createSlice({
    name: 'counter',
    initialState : 0,
    reducers: {
        increment: (state) => state + 1,
        decrement: (state) => state - 1,
    }
})
export const {increment, decrement} = CounterSlice.actions
export default CounterSlice.reducer