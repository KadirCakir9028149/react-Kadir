import { BrowserRouter, Route, Routes } from 'react-router'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Navigation from './pages/Navigation'
import NoPage from './pages/NoPage'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigation />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App