import { useState, useEffect } from "react";
import Card, { CardVariant } from "./components/Card";
import { ITodo, IUser } from "./types/types";
import axios from "axios";
import List from "./components/List";
import UserItem from "./components/UserItem";
import TodoItem from "./components/TodoItem";
import EventsExmple from "./components/EventsExample";

function App() {
  // const users: IUser[] = [
  //   {
  //     id: 1,
  //     name: "Adam",
  //     email: "eee@gmail.com",
  //     address: { city: "Prague", street: "Ukrajinska", zipcode: "100-01" },
  //   },
  //   {
  //     id: 2,
  //     name: "Daniel",
  //     email: "ooo@gmail.com",
  //     address: { city: "Zeneva", street: "Prazska", zipcode: "200-01" },
  //   },
  // ];

  const [users, setUsers] = useState<IUser[]>([]);
  const [todos, setTodo] = useState<ITodo[]>([]);

  useEffect(() => {
    fetchUsers();
    fetchTodos();
  }, []);

  async function fetchUsers() {
    try {
      const response = await axios.get<IUser[]>(
        "https://jsonplaceholder.typicode.com/users"
      );
      setUsers(response.data);
    } catch (e) {
      alert(e);
    }
  }

  async function fetchTodos() {
    try {
      const response = await axios.get<ITodo[]>(
        "https://jsonplaceholder.typicode.com/todos?_limit=10"
      );
      setTodo(response.data);
    } catch (e) {
      alert(e);
    }
  }

  return (
    <div>
      <EventsExmple />
      <Card
        onClick={(text) => console.log(text)}
        variant={CardVariant.outlines}
        width="500px"
        height="300px"
      >
        <button>Click me!</button>
      </Card>
      {/* <UserList users={users} /> */}
      <List
        items={users}
        renderItem={(user: IUser) => <UserItem user={user} key={user.id} />}
      />
      <List
        items={todos}
        renderItem={(todo: ITodo) => <TodoItem todo={todo} key={todo.id} />}
      />
    </div>
  );
}
export default App;
