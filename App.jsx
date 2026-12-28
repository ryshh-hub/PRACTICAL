import { useState, useEffect, useRef } from "react";
import "./App.css";

const students = [
  {
    id: 1,
    name: "Rishitha",
    registerNumber: "23CS001",
    department: "Computer Science",
    cgpa: 9.2,
    status: "Excellent",
  },
  {
    id: 2,
    name: "Aarav",
    registerNumber: "23IT002",
    department: "Information Technology",
    cgpa: 8.4,
    status: "Good",
  },
  {
    id: 3,
    name: "Meera",
    registerNumber: "23ECE003",
    department: "Electronics",
    cgpa: 7.6,
    status: "Satisfactory",
  },
];

function Header() {
  return (
    <header className="header">
      <h1>Student Academic Management System</h1>
      <p>View student details and academic performance</p>
    </header>
  );
}

function StudentCard({ student, onSelect }) {
  return (
    <article className="card">
      <h2>{student.name}</h2>
      <p>Register No: {student.registerNumber}</p>
      <p>Department: {student.department}</p>
      <p>CGPA: {student.cgpa}</p>

      <button
        onClick={() => onSelect(student)}
        aria-label={`View details for ${student.name}`}
        aria-haspopup="dialog"
      >
        View Details
      </button>
    </article>
  );
}

function StudentList({ students, onSelect }) {
  return (
    <section className="student-list" aria-label="Student list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
}

function StudentDetails({ student }) {
  return (
    <div className="details">
      <p><strong>Name</strong> {student.name}</p>
      <p><strong>Register Number</strong> {student.registerNumber}</p>
      <p><strong>Department</strong> {student.department}</p>
      <p><strong>CGPA</strong> {student.cgpa}</p>
      <p><strong>Academic Status</strong> {student.status}</p>
    </div>
  );
}

function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleOutsideClick(event) {
    if (event.target !== dialogRef.current) return;

    const rect = dialogRef.current.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleOutsideClick}
    >
      <h2 id="modal-title">{title}</h2>
      {children}
      <button onClick={onClose} autoFocus>
        Close
      </button>
    </dialog>
  );
}

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleSelect(student) {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  return (
    <main>
      <Header />

      <StudentList
        students={students}
        onSelect={handleSelect}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Student Details"
      >
        {selectedStudent && (
          <StudentDetails student={selectedStudent} />
        )}
      </Modal>
    </main>
  );
}

export default App;