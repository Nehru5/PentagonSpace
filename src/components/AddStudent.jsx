import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const AddStudent = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [mobile, setMobile] = useState("")
  const [department, setDepartment] = useState("")
  const [course, setCourse] = useState("")
  const navigate = useNavigate()

  const handleForm = (e)=>{
        e.preventDefault()
        const data = {name,email,mobile,department,course}
        axios.post("http://localhost:5000/users",data)
        .then(()=>{
            console.log("Data saved")
            setName("")
            setEmail("")
            setMobile("")
            setDepartment("")
            setCourse("")
            navigate("/viewstudent")
        })
        .catch(err=>console.log(err))
  }

  return (
    <>
    <h1>Add Student</h1>
      <form onSubmit={handleForm}>
        <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} placeholder='Enter Name' required /> <br /> <br />

         <input type="text" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder='Enter Email' required /> <br /> <br />

          <input type="text" value={mobile} onChange={(e)=>{setMobile(e.target.value)}} placeholder='Enter Mobile No' required /> <br /> <br />

           <input type="text" value={department} onChange={(e)=>{setDepartment(e.target.value)}} placeholder='Enter Department' required /> <br /> <br />

            <input type="text" value={course} onChange={(e)=>{setCourse(e.target.value)}} placeholder='Enter Course' required /> <br /> <br />

            <button>Add Student</button>


      </form>
    </>
  )
}

export default AddStudent