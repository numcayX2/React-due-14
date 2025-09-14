import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTodoStore } from "../store/todoStore";

const schema = z.object({
  text: z.string().min(1, "กรุณากรอกงานที่จะทำ"),
});

type FormData = z.infer<typeof schema>;

export default function TodoForm() {
  const addTodo = useTodoStore((s) => s.addTodo);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    addTodo(data.text);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col w-full max-w-xl items-start gap-2 mx-auto"
    >
      <div className="w-full gap-4 flex">
        <input
          {...register("text")}
          placeholder="เพิ่มสิ่งที่ต้องทำ"
          className="flex-1 rounded-md border border-gray-300 bg-white p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          เพิ่ม
        </button>
      </div>
      {errors.text && (
        <p className="text-sm text-red-600">{errors.text.message}</p>
      )}
    </form>
  );
}
