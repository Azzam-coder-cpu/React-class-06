import { useState, type FormEvent } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../../features/todo/todoSlice";

export default function TodoForm() {
    const [text, setText] = useState('')
    const dispatch = useDispatch()

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch(addTodo(text))
        setText('')
    } 

  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <input className="todo-form__input" onChange={(e) => setText(e.target.value) } placeholder="Add todo..." />
      <button className="btn" type="submit">
        Add
      </button>
    </form>
  );
}