import { createSlice } from "@reduxjs/toolkit";

const searchSlice=createSlice({
     name:"search",
     initialState:"react course",
     reducers:{
          setSearch:(state,action)=>{
               return action.payload
          }
     }
})

export default searchSlice.reducer;

export const {setSearch}=searchSlice.actions
// console.log(searchSlice)