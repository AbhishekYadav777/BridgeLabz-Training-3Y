
function StudentList({ students, onAdd, onView, onEdit, onDelete }) {
  return (
    <div>
      <h2>Student Management System</h2>

      <button onClick={onAdd}>Add Student</button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Section</th>
            <th>Marks</th>
            <th>Grade</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.section}</td>
              <td>{student.marks}</td>
              <td>{student.grade}</td>
              <td>
                <button onClick={() => onView(student)}>View</button>
                <button onClick={() => onEdit(student)}>Edit</button>
                <button onClick={() => onDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
