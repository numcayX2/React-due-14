import { useCourseStore } from "../store/courseStore";

export default function DropButton({ id, dropped = false }: { id: number; dropped?: boolean }) {
  const toggleDrop = useCourseStore((s) => s.toggleDrop);
  const isDropped = dropped;
  const label = isDropped ? "ยกเลิก" : "ถอน";
  const base = "rounded-md px-3 py-1 text-white shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const styles = isDropped
    ? "bg-gray-600 hover:bg-gray-700 focus:ring-gray-500"
    : "bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-500";

  return (
    <button onClick={() => toggleDrop(id)} className={`${base} ${styles}`}>
      {label}
    </button>
  );
}
