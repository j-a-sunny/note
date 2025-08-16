import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RegistrationForm from './pages/Registration'
import LoginPage from './pages/Login'

function App() {

  return (

    <>
      <RegistrationForm />
      <LoginPage />
    </>
  )
}

export default App
