import { ITodo } from "../types/types";

interface TodoProps {
  todo: ITodo;
}

const TodoItem: React.FunctionComponent<TodoProps> = ({ todo }) => {
  return (
    <div>
      <div style={{ padding: 15, border: "1px solid gray" }}>
        Id:{todo.id}. {todo.title}, state: {todo.completed ? "completed" : "to do"}
      </div>
    </div>
  );
};

export default TodoItem;
