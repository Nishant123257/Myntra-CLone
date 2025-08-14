import { createSlice } from "@reduxjs/toolkit";


const fetchstatusSlice=createSlice({
  name:'fetchstatus',
  initialState:{fetchDone:false, 
    currentlystarted:false,  //false-pending true-done
    currentlyfetching:false,
  },
  reducers:{
    markFetchDone:(state)=>{
       state.fetchDone=true;
    },
   markFetchingstarted:(state)=>{
       state.currentlystarted=true;
       state.currentlyfetching=true;
    },
    markFetchingFinished:(state)=>{
     state.currentlyfetching=false;
    },
  }
  
});
export const fetchstatusAction=fetchstatusSlice.actions;
export default fetchstatusSlice;
