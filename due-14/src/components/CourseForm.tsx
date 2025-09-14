import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCourseStore } from "../store/courseStore";

const schema = z.object({
  code: z.string().min(1, "กรุณากรอกรหัสรายวิชา"),
  nameTH: z.string().min(1, "กรุณากรอกชื่อรายวิชา (ไทย)"),
  nameEN: z.string().min(1, "กรุณากรอกชื่อรายวิชา (อังกฤษ)"),
  unit: z.number().min(1, "หน่วยกิตต้องมากกว่า 0"),
  teacher: z.string().min(1, "กรุณากรอกชื่อผู้สอน"),
  grade: z.enum(["A", "B+", "B", "C+", "C", "D", "F"], {
    message: "กรุณาเลือกเกรด",
  }),
});

type FormData = z.infer<typeof schema>;

export default function CourseForm() {
  const addCourse = useCourseStore((s) => s.addCourse);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    addCourse({ ...data, id: Date.now() });
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <input
        {...register("code")}
        placeholder="รหัสรายวิชา"
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        {...register("nameTH")}
        placeholder="ชื่อรายวิชา (ไทย)"
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        {...register("nameEN")}
        placeholder="ชื่อรายวิชา (อังกฤษ)"
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="number"
        {...register("unit", { valueAsNumber: true })}
        placeholder="หน่วยกิต"
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        {...register("teacher")}
        placeholder="ผู้สอน"
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        {...register("grade")}
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">-- เลือกเกรด --</option>
        {["A", "B+", "B", "C+", "C", "D", "F"].map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <button
        className="mt-2 inline-flex items-center justify-center rounded-md bg-green-600 px-4 py-2 font-medium text-white shadow-sm transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        เพิ่มรายวิชา
      </button>
      {Object.values(errors).map((err) => (
        <p key={err?.message} className="text-sm text-red-600">
          {err?.message}
        </p>
      ))}
    </form>
  );
}
