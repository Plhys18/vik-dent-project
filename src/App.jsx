import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import News from './pages/News'
import About from './pages/About'
import Staff from './pages/Staff'
import Equipment from './pages/Equipment'
import Hygiene from './pages/Hygiene'
import Contact from './pages/Contact'
import './App.css'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/novinky" element={<News />} />
            <Route path="/o-nas" element={<About />} />
            <Route path="/personel" element={<Staff />} />
            <Route path="/vybaveni-ordinace" element={<Equipment />} />
            <Route path="/dentalni-hygiena" element={<Hygiene />} />
            <Route path="/kontakt" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
