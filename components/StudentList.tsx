"use client";

import { useClassroomStore } from "@/store/classroomStore";

export default function StudentList() {
  const selectedId = useClassroomStore((s) => s.selectedClassroomId);
  const getStudents = useClassroomStore(
    (s) => s.getStudentsByClassroom
  );
  const removeStudent = useClassroomStore((s) => s.removeStudent);
  const moveStudent = useClassroomStore((s) => s.moveStudent);
  const classrooms = useClassroomStore((s) => s.classrooms);

  if (selectedId === null)
    return <div className="p-6">Select a classroom</div>;

  const students = getStudents(selectedId);

  return (
    <div className="p-6">
      <h2 className="font-semibold mb-3">Students</h2>

      {students.length === 0 ? (
        <p>No students in this classroom.</p>
      ) : (
        students.map((student) => (
          <div
            key={student.id}
            className="flex justify-between mb-2"
          >
            <span>{student.name}</span>

            <div className="flex gap-2">
              {classrooms
                .filter((c) => c.id !== selectedId)
                .map((c) => (
                  <button
                    key={c.id}
                    onClick={() =>
                      moveStudent(student.id, c.id)
                    }
                    className="bg-yellow-500 text-white px-2 rounded"
                  >
                    Move to {c.name}
                  </button>
                ))}

              <button
                onClick={() => removeStudent(student.id)}
                className="bg-red-500 text-white px-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}