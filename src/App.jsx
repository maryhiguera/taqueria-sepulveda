import { Header } from './components/Header.jsx'
import { Footer } from './components/Footer.jsx'
import { MenuPage } from './pages/MenuPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { Routes, Route } from 'react-router-dom'
import { ContactUsPage } from './pages/ContactUsPage.jsx'

export function App() {
  return (
    <div>
      <Header />
      <HomePage />
      <MenuPage />
      <Footer />
    </div>
  )
}
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/menu" element={<MenuPage />} />
  <Route path="/contact" element={<ContactUsPage />} />
</Routes>

