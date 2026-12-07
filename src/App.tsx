import Navbar from './components/Navbar'
import Welcome from './components/Welcome'
import TravelWallet from './components/TravelWallet'
import BeforeYouArrive from './components/BeforeYouArrive'
import Itinerary from './components/Itinerary'
import Quest from './components/Quest'
import Message from './components/Message'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#wallet"
        className="sr-only z-[60] rounded-full bg-choco px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Welcome />
        <TravelWallet />
        <BeforeYouArrive />
        <Itinerary />
        <Quest />
        <Message />
      </main>
      <Footer />
    </>
  )
}
