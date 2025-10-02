import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./counterSlice";
import { setMessage } from "./messageSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const message = useSelector((state) => state.message.text);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

      <h2>Message: {message}</h2>
      <input
        placeholder="Type message"
        onChange={(e) => dispatch(setMessage(e.target.value))}
      />
    </div>
  );
}

export default App;
