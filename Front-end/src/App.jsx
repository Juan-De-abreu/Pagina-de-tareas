import { BrowserRouter, Route, Routes } from "react-router-dom"
import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"

import ListTareas from "./pages/tareas/ListTareas"


const App = () => {
   const [darkMode, setDarkMode] = useState('dark')

  const toggleTheme = () => {
    setDarkMode(!darkMode)
    document.body.setAttribute('data-bs-theme', !darkMode ? 'dark' : 'light')
  }
  return (
    <BrowserRouter>
      <div className="app">
        <Header darkMode={darkMode} toggleTheme={toggleTheme} />
          <Routes>
            <Route path="/" element={<ListTareas />} />
            <Route path="/listtareas" element={<ListTareas />} />


             <Route path="*" element={<ListTareas />} />
          </Routes>
        <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App