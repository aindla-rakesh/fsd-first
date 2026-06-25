import axios from "axios";

const Rest_API_BASE_URL = "http://localhost:8082/school/getStudents";
const Rest_API_POST_URL = "http://localhost:8082/school/create";
const Rest_API_GET_BY_ID_URL = "http://localhost:8082/school/getStudent";
const Rest_API_UPDATE_URL = "http://localhost:8082/school/updateStudent";
const Rest_API_DELETE_URL = "http://localhost:8082/school/deleteStudent";

export const listOfStudents = axios.get(Rest_API_BASE_URL);

export const getStudentById = (id) => {
  return axios.get(`${Rest_API_GET_BY_ID_URL}/${id}`);
};

export const createStudent = (student) => {
  return axios.post(Rest_API_POST_URL, student);
};

export const updateStudent = (id, student) => {
  return axios.put(`${Rest_API_UPDATE_URL}/${id}`, student);
};

export const deleteStudent = (id) => axios.delete(Rest_API_DELETE_URL+'/'+id);