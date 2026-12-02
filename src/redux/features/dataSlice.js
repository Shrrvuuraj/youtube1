import { createSlice } from "@reduxjs/toolkit";

const dataSlice = createSlice({
  name: "data",
  initialState: "hello",

  reducers: {
    update: (state, action) => {
      state = action.payload;
    },
  },
});

export default dataSlice.reducer;

export const { update } = dataSlice.actions;
