import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MatiksLanding from './Pages/MatiksLanding.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage.jsx";
import SignupPage from "./Pages/SignupPage.jsx";
import ProfilePage from './Pages/ProfilePage.jsx'
import GamePage from './Pages/GamePage.jsx'
import GameConfigPage from './Pages/GameConfigPage.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MatiksLanding />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/SignupPage" element={<SignupPage />} />
          <Route path="/ProfilePage" element={<ProfilePage />} />
          <Route path="/config" element={<GameConfigPage />} />
          <Route path="/game" element={<GamePage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
