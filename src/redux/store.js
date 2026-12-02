import { configureStore } from "@reduxjs/toolkit";
// import data from "./features/dataSlice";
import dataSlice from "./features/dataSlice";

export const store=configureStore({
     reducer:{
          data:dataSlice
     }
})