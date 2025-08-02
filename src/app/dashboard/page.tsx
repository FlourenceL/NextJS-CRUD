"use client";
import { useEffect, useState } from "react";
import { Student } from "@/models/student";

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [studentName, setStudentName] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const fetchStudents = () => {
    fetch("/api/student")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = async () => {
    if (!studentName.trim()) return;

    if (editId) {
      // Update student
      await fetch("/api/student", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Id: editId, StudentName: studentName }),
      });
      setEditId(null);
    } else {
      // Add new student
      await fetch("/api/student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ StudentName: studentName }),
      });
    }

    setStudentName("");
    fetchStudents();
  };

  const handleEdit = (student: Student) => {
    setEditId(student.Id);
    setStudentName(student.StudentName ?? "");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Students</h1>

      {/* Add or edit student */}
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Enter name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add"} Student
        </button>
      </div>

      <table className="min-w-full bg-black border border-gray-200 shadow-md rounded-lg overflow-hidden">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b text-left">ID</th>
            <th className="py-2 px-4 border-b text-left">Name</th>
            <th className="py-2 px-4 border-b text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.Id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b">{student.Id}</td>
              <td className="py-2 px-4 border-b">
                {student.StudentName ?? "N/A"}
              </td>
              <td className="py-2 px-4 border-b flex gap-2">
                <button
                  onClick={() => handleEdit(student)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={async () => {
                    await fetch(`/api/student?id=${student.Id}`, {
                      method: "DELETE",
                    });
                    fetchStudents();
                  }}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
