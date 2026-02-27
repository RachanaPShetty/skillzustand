"use client";

import { useState } from "react";
import { useClassroomStore } from "@/store/classroomStore";

export default function AddStudentForm() {
  const [name, setName] = useState("");

  const selectedId = useClassroomStore((s) => s.selectedClassroomId);
  const addStudent = useClassroomStore((s) => s.addStudent);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || selectedId === null) return;

    addStudent(name, selectedId);
    setName("");
  };

  return (
    <div className="p-6">
      <h2 className="font-semibold mb-3">Add Student</h2>

      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter student name"
          className="border p-2 rounded w-full"
        />
        <button className="bg-green-600 text-white px-4 rounded">
          Add
        </button>
      </form>
    </div>
  );
}