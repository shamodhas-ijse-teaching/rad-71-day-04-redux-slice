import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

const initialState = {
  count: 0
}

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    incriment: (state: any) => {
      state.count += 1
    },
    decriment: (state: any) => {
      state.count -= 1
    },
    setValue: (state: any, action: PayloadAction<number>) => {
      state.count = action.payload
    }
  }
})

// actions
export const { incriment, decriment, setValue } = counterSlice.actions

// reducer
export default counterSlice.reducer
