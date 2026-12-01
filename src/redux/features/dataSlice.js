import { createSlice } from "@reduxjs/toolkit";

const dataSlice = createSlice({
  name: data,
  initialState: null,

  reducers: {
    update: (state, action) => {
      state = action.payload;
    },
  },
});

export default dataSlice;

export const { update } = dataSlice.actions;
