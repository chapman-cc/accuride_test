import { getTodos } from "@/services/getTodos";

export default async function Home() {
  const todos = await getTodos();
  return (
    <div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
