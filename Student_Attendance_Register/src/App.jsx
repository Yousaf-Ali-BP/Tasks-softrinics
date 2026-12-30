import "./App.css";
import { useState } from "react";
import StudentCard from "./components/StudentCard";
import Summery from "./components/Summery";
import AddStudent from "./components/AddStudent";



  

function App() {
  const [students,setStudents]=useState([
    {
    id:1,
    name: "Yousaf Ali BP",
    attendance: false,
  },
  {
    id: 2,
    name: "John Dow",
    attendance: false,
  },
  {
    id:3,
    name: "Rahul k",
    attendance: false,
  },
  ])
  return (
    <div className="flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-12">Student Attendance</h1>
      <Summery students={students}/>
      <StudentCard students={students}  setStudents={setStudents}/>
      <AddStudent setStudents={setStudents}/>
    </div>
  );
}

export default App;
