import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../../../../root/rootStore";
import { initialState } from "./RNGMachineSliceModel";

const RNGMachineSlice = createSlice({
    name: "RNGMachineSlice",
    initialState,
    reducers: {
        addNumberHistory: (state, action) => {
            const value = action.payload;
            if (state.numberHistory[state.numberHistory.length - 1] !== value) {
                state.numberHistory.push(value);
            }
        }
    },
});

export const {
    addNumberHistory
} = RNGMachineSlice.actions;

//Selectors
export const getNumberHistory = (state: RootState): number[] => state.RNGMachine.numberHistory


export default RNGMachineSlice.reducer;