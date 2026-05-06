import { useState } from 'react'
import './App.css'

import { FinanceProvider } from './context/FinanceContext'
import Navbar from './layout/Navbar'
import Home from './page/Home'
import HistoryPage from './page/HistoryPage'

function App() {
  return (
    <>
      <FinanceProvider>

        <Navbar />

        <Home />

      </FinanceProvider>
    </>
  )
}

export default App
