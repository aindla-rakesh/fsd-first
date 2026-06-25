import React, { useEffect, useState } from 'react'
import { listOfStudents, deleteStudent } from '../services/StudentService'
import { useNavigate } from 'react-router-dom'

const StudentList = () => {
    const [students, setStudent] = useState([])

    const navigater = useNavigate();

    useEffect(() => {
        getCallStudents();
    }, [])

    function getCallStudents(){
        listOfStudents
            .then((response) => {
                setStudent(response.data || [])
            })
            .catch((error) => {
                console.error(error)
            })

    }

    function addStudent(){
    navigater('/add-student')
    }

    function updateStudent(id){
       console.log('update id  >>>  '+id) 
       navigater(`/edit-employee/${id}`);
    }

    function handleDeleteStudent(id){
        console.log('delete --'+id);
        deleteStudent(id)
            .then((response) => {
                getCallStudents();
            })
            .catch((error) => {
                console.error(error);
            })
    }

    return (
        <div className='container'>
            <h2>List of students:</h2>
            <div className='mb-2 text-start'>
              <button type="button" className="btn btn-primary" onClick={addStudent}>Add Student</button>
            </div>
            <table className='table table-striped table-bordered table-hover'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student, index) => (
                        <tr key={student.id ?? index}>  
                            <td>{student.id ?? index}</td>
                            <td>{student.firstName ?? student.firstname ?? ''}</td>
                            <td>{student.lastName ?? student.LastName ??  ''}</td>
                            <td>{student.address ?? student.adress ?? ''}</td>
                            <td>
                                <button className='btn btn-info me-2' onClick={() => updateStudent(student.id)}>
                                    ✎ 
                                </button>
                                <button className='btn btn-danger' onClick={() => handleDeleteStudent(student.id)}>
                                    🗑 
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default StudentList