import { useCourseStore } from "../store/courseStore";

export default function DropButton({ id }: { id: number }) {
  const toggleDrop = useCourseStore((s) => s.toggleDrop);
  return (
    <button
      onClick={() => toggleDrop(id)}
      className="rounded-md bg-yellow-500 px-3 py-1 text-white shadow-sm transition-colors hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
    >
      ถอน / ยกเลิก
    </button>
  );
}
