import { useState } from "react"



function AddStudent({setStudents}) {

    const [name,setName]=useState('')
    
    function addStudent(studentName){
        if (!studentName.trim()) return;
        setStudents((prevStudents)=>[
         ...prevStudents,
            {
                id:Date.now(),
                name:studentName,
                attandence:'Absent'
            }
        
        ])
        setName('')
}
    
  return (
    <div className="mt-12">
      <input onChange={(event)=>setName(event.target.value)}  className="bg-blue-50 py-2 px-4 border-2 border-blue-950 rounded-l-lg" type="text" value={name}/>
      <button onClick={()=>{addStudent(name)}}  className="bg-blue-950 py-2 px-4 text-white font-bold text-lg rounded-r-lg">Add New Student </button>
    </div>
  )
}

export default AddStudent
