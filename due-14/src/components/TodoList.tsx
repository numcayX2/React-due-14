import { useTodoStore } from "../store/todoStore";

export default function TodoList() {
  const { todos, removeTodo } = useTodoStore();

  return (
    <ul className="mt-4 space-y-2">
      {todos.map((t) => (
        <li
          key={t.id}
          className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3 shadow-sm"
        >
          <span className="text-black">{t.text}</span>
          <button
            onClick={() => removeTodo(t.id)}
            className="text-sm font-medium text-red-600 hover:text-red-700"
          >
            ลบ
          </button>
        </li>
      ))}
    </ul>
  );
}
