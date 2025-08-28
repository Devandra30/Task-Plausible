
import Features from "./components/features"
import Footer from "./components/footer"
import Header from "./components/header"
import Hero from "./components/hero"
import Price from "./components/price"

import Testimoni from "./components/testimoni"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header/>
      <Hero></Hero>
      <Features></Features>
      <Testimoni></Testimoni>
      <Price></Price>
      <Footer></Footer>
    </div>
  )
}
