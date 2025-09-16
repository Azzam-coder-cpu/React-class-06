import type { RootState } from "../../app/Store";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../../features/counter/counterSlice";

interface Props {
  value?: number;
}

export default function Counter({ value = 0 }: Props) {
    const counter = useSelector((state: RootState) => state.counter.value)
    const dispatch = useDispatch()
    console.log('counter', counter)
  return (
    <section className="counter">
      <h2 className="counter__title">Counter</h2>

      <div className="counter__display" aria-live="polite">
        {counter}
      </div>

      <div className="counter__controls">
        <button className="btn" onClick={() => dispatch(decrement())} type="button" aria-label="Decrement">
          −
        </button>
        <button className="btn" onClick={() => dispatch(increment())} type="button" aria-label="Increment">
          +
        </button>
        <button className="btn btn--muted" onClick={() => dispatch(reset())} type="button" aria-label="Reset">
          Reset
        </button>
      </div>
    </section>
  );
}