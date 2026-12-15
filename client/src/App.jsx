import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { AuthProvider } from './context/AuthContext'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import News from './pages/News'
import NewsDetails from './pages/NewsDetails'
import SubmitNews from './pages/SubmitNews'
import Scholarships from './pages/Scholarships'
import ScholarshipDetails from './pages/ScholarshipDetails'
import Community from './pages/Community'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import SubmitScholarship from './pages/SubmitScholarship'


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetails />} />
          <Route path="/submit-news" element={<SubmitNews />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/scholarships/:id" element={<ScholarshipDetails />} />
          <Route path="/community" element={<Community />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/submit-scholarship" element={<SubmitScholarship />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
