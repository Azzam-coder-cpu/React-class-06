import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";
import type { RootState } from "../../app/Store";

export default function TodoList() {
    const {list} = useSelector((state : RootState) => state.todo)
  return (
    <ul className="todo-list">
        {list.map((todo) => (<TodoItem text={todo.text} completed={todo.completed} id = {todo.id}/>))}
      {/* Static examples — students will replace with mapped state */}    
      {/* <TodoItem text="Write unit tests" completed={true} /> */}
    </ul>
  );
}