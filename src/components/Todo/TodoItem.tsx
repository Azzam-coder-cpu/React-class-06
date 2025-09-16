import { useDispatch } from "react-redux";
import { deleteTodo } from "../../features/todo/todoSlice";


interface Props {
  text: string;
  completed?: boolean;
  id?: string | any;
}

function TodoItem({ text, completed = false , id}: Props) {
    const dispatch = useDispatch()
    const onDelete = (id:string) => {
            dispatch(deleteTodo(id))
    }
  return (
    <li className="todo-item">
      <input
        className="todo-item__checkbox"
        type="checkbox"
        checked={completed}
        readOnly
      />
      <span
        className={`todo-item__text ${
          completed ? "todo-item__text--done" : ""
        }`}
      >
        {text}
      </span>
      <div className="todo-item__actions">
        <button className="btn btn--small">Edit</button>
        <button className="btn btn--small btn--muted" onClick={() => onDelete(id)}>Delete</button>
      </div>
    </li>
  );
}

export default TodoItem;