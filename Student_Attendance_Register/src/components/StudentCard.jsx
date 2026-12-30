function StudentCard({ students, setStudents }) {
  function toggleAttendace(id) {
    setStudents((prevStudents) =>
      prevStudents.map((student) => {
        if (student.id === id) {
          return {
            ...student,
            attendance: student.attendance === false ? true : false,
          };
        }
        return student;
      }),
    );
  }

  return (
    <div>
      {students.map((student) => (
        <div
          className="mb-4 flex justify-between items-center w-120 bg-blue-100 px-8 py-4 rounded-lg"
          key={student.id}
        >
          <p className="text-lg text-slate-950">
            {" "}
            {student.name} :{" "}
            <span className="font-bold">{student.attendance ? 'Present' : 'Absent'}</span>
          </p>
          <button
            onClick={() => {
              toggleAttendace(student.id);
            }}
            className= {student.attendance ? "p-3 bg-red-600 rounded-md text-white font-bold" : "p-3 bg-green-600 rounded-md text-white font-bold"}
          >
            {student.attendance ? 'Mark Absent' : 'Mark Present'}
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentCard;
