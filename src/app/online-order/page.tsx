import Footer from '@/components/ui/footer'
import Navbar from '@/components/ui/navbar'
import Section1 from '@/components/ui/orderMenu/HeroSection'
import Section2 from '@/components/ui/orderMenu/FeaturesMenuItem'
import React from 'react'

const page = () => {
  return (
    <>
     <nav>
      <Navbar/>    
     </nav>  
      
     <main>
        <section>
          <Section1/>
        </section>
        <section>
          <Section2/>
        </section>
     </main>
     <footer>
        <Footer/>
     </footer>
    </>
  )
}

export default page