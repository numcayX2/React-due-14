import { useCourseStore } from "../store/courseStore";
import DropButton from "./DropButton";

export default function CourseList() {
  const { courses, gpa } = useCourseStore();

  return (
    <div className="mt-4 space-y-2">
      <ul className="space-y-2">
        {courses.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3 shadow-sm"
          >
            <div className="text-black">
              <span className="font-medium">{c.code}</span> - {c.nameTH} ({c.grade})
              {c.drop && (
                <span className="ml-2 rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-800">
                  ถอนแล้ว
                </span>
              )}
            </div>
            <DropButton id={c.id} />
          </li>
        ))}
      </ul>
      <p className="font-semibold">เกรดเฉลี่ย (GPA): {gpa().toFixed(2)}</p>
    </div>
  );
}
