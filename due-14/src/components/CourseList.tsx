import { useCourseStore } from "../store/courseStore";
import DropButton from "./DropButton";

export default function CourseList() {
  const { courses, gpa } = useCourseStore();

  const active = courses.filter((c) => !c.drop);
  const dropped = courses.filter((c) => c.drop);

  return (
    <div className="mt-4 space-y-6">
      <div>
        <h2 className="mb-2 text-xl font-semibold">รายวิชา</h2>
        <ul className="space-y-2">
          {active.map((c) => (
            <li
              key={c.id}
              className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3 shadow-sm"
            >
              <div className="text-black">
                <span className="font-medium">{c.code}</span> - {c.nameTH} ({c.grade})
              </div>
              <DropButton id={c.id} dropped={false} />
            </li>
          ))}
          {active.length === 0 && (
            <li className="rounded-md border border-dashed border-gray-300 p-3 text-sm text-gray-600">
              ไม่มีรายวิชาในรายการปกติ
            </li>
          )}
        </ul>
      </div>

      <div>
        <h2 className="mb-2 text-xl font-semibold">รายวิชาที่ถอนแล้ว</h2>
        <ul className="space-y-2">
          {dropped.map((c) => (
            <li
              key={c.id}
              className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3 shadow-sm"
            >
              <div className="text-black">
                <span className="font-medium">{c.code}</span> - {c.nameTH} ({c.grade})
              </div>
              <DropButton id={c.id} dropped={true} />
            </li>
          ))}
          {dropped.length === 0 && (
            <li className="rounded-md border border-dashed border-gray-300 p-3 text-sm text-gray-600">
              ยังไม่มีรายวิชาที่ยกเลิก/ถอน
            </li>
          )}
        </ul>
      </div>

      <p className="font-semibold">เกรดเฉลี่ย (GPA): {gpa().toFixed(2)}</p>
    </div>
  );
}
