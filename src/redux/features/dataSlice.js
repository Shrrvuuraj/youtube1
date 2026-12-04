import { createSlice } from "@reduxjs/toolkit";

const dataSlice = createSlice({
  name: "data",
  initialState: [],

  reducers: {
    update: (state, action) => {
      return action.payload;
    },
  },
});

export default dataSlice.reducer;

export const selectAllData=(state)=>state.data

export const { update } = dataSlice.actions;
// console.log(dataSlice)


//  prepare ,thunk are not setup yet