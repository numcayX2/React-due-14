import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";
 

function App() {
  return (
    <div className="container mx-auto max-w-3xl p-6 space-y-10">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight mb-4">สิ่งที่ต้องทำ</h1>
        <div className="space-y-4">
          <TodoForm />
          <TodoList />
        </div>
      </section>

      <section>
        <h1 className="text-3xl font-semibold tracking-tight mb-4">รายวิชา</h1>
        <div className="space-y-4">
          <CourseForm />
          <CourseList />
        </div>
      </section>
    </div>
  );
}

export default App;
