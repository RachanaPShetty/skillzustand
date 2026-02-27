"use client";

import { useClassroomStore } from "@/store/classroomStore";

export default function ClassroomList() {
  const classrooms = useClassroomStore((s) => s.classrooms);
  const selected = useClassroomStore((s) => s.selectedClassroomId);
  const selectClassroom = useClassroomStore((s) => s.selectClassroom);
  const getCount = useClassroomStore(
    (s) => s.getStudentCountByClassroom
  );

  return (
    <div className="p-6">
      <h2 className="font-semibold mb-4">Classrooms</h2>

      {classrooms.map((c) => (
        <div
          key={c.id}
          onClick={() => selectClassroom(c.id)}
          className={`p-4 mb-3 rounded shadow cursor-pointer ${
            selected === c.id
              ? "bg-blue-500 text-white"
              : "bg-white"
          }`}
        >
          <h3>{c.name}</h3>
          <p>
            Students: {getCount(c.id)} / {c.capacity}
          </p>
        </div>
      ))}
    </div>
  );
}