import Footer from '@/components/ui/footer'
import Navbar from '@/components/ui/navbar'
import React from 'react'
import CheckoutPage from '@/components/ui/checkout/checkoutsection' 
const Checkoutpage = () => {
  return (
<>
<header>
  <nav>
    <Navbar/>
  </nav>
</header>
<main>
<section>
  <CheckoutPage/>
</section>
</main>
<footer>
  <Footer/>
</footer>

</>
  )
}

export default Checkoutpage