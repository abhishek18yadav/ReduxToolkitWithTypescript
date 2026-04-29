
import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from '../Slices/CounterSlice'
export const Store = configureStore({
    reducer: {
        counter: CounterReducer
    },
})

export type RootState = ReturnType<typeof Store.getState>
export type AppDispatch = typeof Store.dispatch