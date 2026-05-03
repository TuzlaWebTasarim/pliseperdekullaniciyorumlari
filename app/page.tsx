import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustStats from '@/components/TrustStats'
import Products from '@/components/Products'
import BrandValue from '@/components/BrandValue'
import Process from '@/components/Process'
import Reviews from '@/components/Reviews'
import Applications from '@/components/Applications'
import ServiceAreas from '@/components/ServiceAreas'
import Quality from '@/components/Quality'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import MobileBar from '@/components/MobileBar'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <Products />
        <BrandValue />
        <Process />
        <Reviews />
        <Applications />
        <ServiceAreas />
        <Quality />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
