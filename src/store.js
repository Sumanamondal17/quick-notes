import { configureStore } from '@reduxjs/toolkit'
import makeReducer from './redux/makeSlice'
export const store = configureStore({
  reducer: {
    note: makeReducer,
  },
})