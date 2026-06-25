import heroImg from './assets/hero.png'
import './App.css'
import StudentList from './components/StudentList'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddStudent from './components/AddStudent'

function App() {
  return (
    <div
      className='app-background'
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), url(${heroImg})`,
      }}
    >
      <BrowserRouter>
      <HeaderComponent/>
      <Routes>
         <Route path='/' element={<StudentList/>}></Route>
         <Route path='/getStudents' element={<StudentList/>}></Route>
         <Route path='/add-student' element={<AddStudent/>}></Route>
         <Route path='/edit-employee/:id' element={<AddStudent/>} ></Route>
      </Routes>
      <FooterComponent/>
      </BrowserRouter>
    </div>
  )
}

export default App
