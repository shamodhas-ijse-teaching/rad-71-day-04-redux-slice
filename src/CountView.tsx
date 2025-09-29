import { useSelector } from "react-redux"
import type { RootState } from "./redux/store"

const CountView = () => {
  const count = useSelector((state: RootState) => state.counter.count)

  return (
    <div>
      <h1>This is Coun View Component</h1>
      <h1>{count}</h1>
    </div>
  )
}

export default CountView
