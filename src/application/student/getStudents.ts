import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import type { Student } from "../../domain/student/student.type";
import { db } from "../../infrastructure/firebase/firebase.config";

export default function subscribeStudentsRealtime(
  onChange: (students: Student[]) => void
): () => void {
  const studentsRef = collection(db, "students");
  const q = query(studentsRef, orderBy("name", "asc"));

  return onSnapshot(q, (snapshot) => {
    const students: Student[] = snapshot.docs.map((document) => {
      const data = document.data();

      return {
        id: document.id,
        name: data.name as string,
        studentKey: data.studentKey as string,
      };
    });

    onChange(students);
  });
}