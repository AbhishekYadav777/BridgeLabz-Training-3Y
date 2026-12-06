
import { useState } from "react";

function StudentForm({ onSubmit, editStudent, onCancel }) {
  const [name, setName] = useState(editStudent?.name || "");
  const [section, setSection] = useState(editStudent?.section || "");
  const [marks, setMarks] = useState(editStudent?.marks ?? "");
  const [grade, setGrade] = useState(editStudent?.grade || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !section || marks === "" || !grade) {
      alert("Please fill all fields");
      return;
    }

    if (Number(marks) < 0 || Number(marks) > 100) {
      alert("Marks must be between 0 and 100");
      return;
    }

    onSubmit({
      name,
      section,
      marks: Number(marks),
      grade,
    });
  };

  return (
    <div>
      <h2>{editStudent ? "Edit Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
          />
        </div>

        <br />

        <div>
          <label>Section: </label>
          <input
            type="text"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            placeholder="Enter section"
          />
        </div>

        <br />

        <div>
          <label>Marks: </label>
          <input
            type="number"
            min="0"
            max="100"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            placeholder="Enter marks"
          />
        </div>

        <br />

        <div>
          <label>Grade: </label>
          <input
            type="text"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="Enter grade"
          />
        </div>

        <br />

        <button type="submit">
          {editStudent ? "Update Student" : "Add Student"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
