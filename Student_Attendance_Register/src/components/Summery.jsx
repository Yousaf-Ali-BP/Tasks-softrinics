
function Summery({students}) {

    const total=students.length
    const present=students.filter((students)=>(students.attendance===true)).length
    const absent=students.filter((student)=>(student.attendance===false)).length
  return (
    <div>
      <p className="text-lg mb-8">Total : {total}, Present : {present}, Absent : {absent}</p>
    </div>
  )
}

export default Summery
