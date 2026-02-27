import Navbar from "@/components/Navbar";
import ClassroomList from "@/components/ClassroomList";
import AddStudentForm from "@/components/AddStudentForm";
import StudentList from "@/components/StudentList";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Navbar />
      <ClassroomList />
      <AddStudentForm />
      <StudentList />
    </main>
  );
}