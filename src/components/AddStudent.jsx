import React, { useEffect, useState } from 'react'
import { createStudent, getStudentById, updateStudent } from '../services/StudentService'
import { useNavigate, useParams } from 'react-router-dom'

const AddStudent = () => {
  const [firstName,setFirstName] = useState('')
  const [lastName,setLastName] = useState('')
  const [address,setAddress] = useState('')
  const navigate = useNavigate();
  const { id } = useParams();

  function handleFirstName(e){
    setFirstName(e.target.value);
  }
  function handleLastName(e){
    setLastName(e.target.value);

  }
  function handleAddress(e){
    setAddress(e.target.value);
  }

  function saveStudent(e){
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const student = { firstName, lastName, address }
    console.log("student:>> "+ student.address);

    const request = id ? updateStudent(id, student) : createStudent(student)

    request
      .then((response) => {
        console.log(id ? 'Student updated' : 'Student created', response.data)
        navigate('/getStudents')
      })
      .catch((error) => {
        console.error(id ? 'Update student failed' : 'Create student failed', error)
      })
  }

  useEffect(() => {
    if (id) {
      getStudentById(id)
        .then((response) => {
          const student = response.data || {}
          setFirstName(student.firstName || student.firstname || '')
          setLastName(student.lastName || student.LastName || student.lastname || '')
          setAddress(student.address || student.adress || '')
        })
        .catch((error) => {
          console.error('Failed to load student', error)
        })
    }
  }, [id])

  // validation
  const [error, setError] = useState({
    firstName:'',
    lastName:'',
    address:''
})

function validateForm(){
    let valid=true;
    const errorCopy={... error}
    if(firstName.trim()){
        errorCopy.firstName='';
    }else{
        errorCopy.firstName='FirstName is required';
        valid=false;
    }
    if(lastName.trim()){
        errorCopy.lastName='';
    }else{
         errorCopy.lastName='LastName is required';
          valid=false;
    }    
    if(address.trim()){
        errorCopy.address='';
    }else{
         errorCopy.address='Address is required';
          valid=false;
    }
    setError(errorCopy);
   return valid;
}

function pageTitle(){
    if(id){
        return  <h2 className='text-center'>Update Employee </h2>
    }else{
        return  <h2 className='text-center'>Add Employee </h2>
    }

}

  return (
<div className='container'>
    <br></br>
    <div className='row'>
          <div className='card col-md6' >
            {pageTitle()}
            <div className='card-body'>
                <form>
                    <div className='form-group mb-2'>
                        <label className='form-label'>First Name:</label>
                        <input type='text' placeholder='enter firstName'
                        name='firstname' value={firstName}
                        className={`form-control ${error.firstName? 'is-invalid':''}`} onChange={handleFirstName}></input>
                       {error.firstName && <div className='invalid-feedack'>{error.firstName}</div>}
                    </div>
                    <div className='form-group mb-1'>
                        <label className='form-label'>Last Name:</label>
                        <input type='text' placeholder='enter lastName'
                        name='lastname' value={lastName}
                        className={`form-control ${error.lastname ? 'is-invalid':''}`} onChange={handleLastName}></input>
                        {error.lastName && <div className='invalid-feedback'>{error.lastName}</div>}
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Address:</label>
                        <input type='text' placeholder='enter adddress'
                        name='address' value={address}
                        className={`form-control ${error.address? 'is-invalid':''}`} onChange={handleAddress}></input>
                        {error.address && <div className='invalid-feedack'>{error.address}</div>}
                    </div>
                    <button className='btn btn-success' onClick={saveStudent}>Submit</button>
                </form>

            </div>
        

        </div>
    </div>
    </div>

  )
}

export default AddStudent