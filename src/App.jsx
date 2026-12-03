import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Styles from './components/Styles.jsx'
import Studio from './components/Studio.jsx'
import Gallery from './components/Gallery.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Styles />
        <Studio />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}