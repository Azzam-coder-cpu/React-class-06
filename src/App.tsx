import Counter from "./components/Counter/Counter";
import TodoForm from "./components/Todo/TodoForm";
import TodoList from "./components/Todo/TodoList";
import './index.css'

export default function App() {
  return (
    // <Counter />
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Todo App (Starter)</h1>
        <p className="app__subtitle">
          No Redux yet — students will add store, slice, and CRUD logic.
        </p>
      </header>
      <main className="app__main">
        <section className="card">
          <TodoForm />
          <TodoList />
        </section>
      </main>
    </div>
  );
}