
function StudentDetails({ student, onBack }) {
  if (!student) {
    return <p>No student selected.</p>;
  }

  return (
    <div>
      <h2>Student Details</h2>

      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Section:</strong> {student.section}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
      <p><strong>Grade:</strong> {student.grade}</p>

      <p>
        <strong>Result:</strong>{" "}
        {student.marks >= 40 ? "Pass" : "Fail"}
      </p>

      <button onClick={onBack}>Back</button>
    </div>
  );
}

export default StudentDetails;
