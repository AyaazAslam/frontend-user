import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import BuyForm from './pages/BuyForm'
import Winners from './pages/Winners'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buy" element={<BuyForm />} />
            <Route path="/winners" element={<Winners />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
