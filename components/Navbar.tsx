"use client";

import { useClassroomStore } from "@/store/classroomStore";

export default function Navbar() {
  const totalStudents = useClassroomStore(
    (state) => state.getTotalStudents()
  );

  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold">Classroom System</h1>
      <div>Total Students: {totalStudents}</div>
    </div>
  );
}