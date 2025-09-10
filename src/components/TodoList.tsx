import { useReducer, useState } from "react";
import type React from "react";

type Todo = {
  id: number;
  text: string;
};
type State = {
  todos: Todo[];
};

type Action =
  | { type: "ADD_TODO"; payload: string }
  | { type: "REMOVE_TODO"; playload: number };

const initialState: State = {
  todos: [],
};

const todoReducer = (state: State, action: Action) => {
  switch (action.type) {
    case "ADD_TODO": {
      const newTodo: Todo = {
        id: state.todos.length + 1,
        text: action.payload,
      };
      return { todos: [...state.todos, newTodo] };
    }
    case "REMOVE_TODO":
      return {
        todos: state.todos.filter((todo) => todo.id !== action.playload),
      };

    default:
      return state;
  }
};

const emojiMap: { [key: string]: string } = {
  eat: "Amburguesa",
  sleep: "Mimido",
  boom: "Guayakill",
  edwin: "Mariposon",
};

const TodoList: React.FC = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [todoText, setTodoText] = useState("");

  const handleAddTodo = () => {
    const mappedText = emojiMap[todoText.toLowerCase()] ?? todoText;
    if (mappedText.trim()) {
      dispatch({ type: "ADD_TODO", payload: mappedText });
      setTodoText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  return (
    <div>
      <em>Hecho con useReducer</em>
      <h1>Emojis Todo List</h1>
      <input
        type="text"
        value={todoText}
        onChange={(e) => setTodoText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Escribe algo chch"
      />
      <ul>
        {state.todos.map((todo) => (
          <li
            key={todo.id}
            onClick={() => dispatch({ type: "REMOVE_TODO", playload: todo.id })}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default TodoList;
