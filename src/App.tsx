import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "./redux/store"
import CountView from "./CountView"
import { decriment, incriment, setValue } from "./redux/features/counterSlice"

const App = () => {
  // const count = useSelector((state) => {
  //   console.log(state)
  //   return state.counter.count
  // })
  const count = useSelector((state: RootState) => state.counter.count)

  const dispatch: AppDispatch = useDispatch()

  const handleIncriment = () => {
    dispatch(incriment())
  }

  const handleDecriment = () => {
    dispatch(decriment())
  }

  const handleReset = () => {
    dispatch(setValue(0))
  }

  return (
    <div>
      <CountView />
      <h1>Count : {count}</h1>
      <button onClick={handleIncriment}>+</button>
      <button onClick={handleReset}>reset</button>
      <button onClick={handleDecriment}>-</button>
    </div>
  )
}

export default App
