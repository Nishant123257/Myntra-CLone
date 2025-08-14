import {configureStore} from '@reduxjs/toolkit'
import itemsSlice from './itemSlice';
import fetchstatusSlice from './fetchStatusSlice';
import bagSlice from './bagSlice';

const myntrastore=configureStore({reducer:{
  items:itemsSlice.reducer,
  fetchStatus:fetchstatusSlice.reducer,
  bag:bagSlice.reducer
}
})
export default myntrastore;