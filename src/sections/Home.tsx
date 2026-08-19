
import Navbar from '../components/Navbar'
import Hero from './Hero'
import Badges from './Badges'
import FeaturedDestinations from './FeaturedDestinations'
import CoreFeatures from './CoreFeatures'
import Testimonials from './Testimonials'
import Pricing from './Pricing'
import InstantFlightBooking from './InstantFlightBooking'
import SmartHotelBooking from './SmartHotelBooking'
import ContactUs from './ContactUs'
import Footer from './Fototer'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Badges/>
        <FeaturedDestinations/>
        <CoreFeatures/>
        <InstantFlightBooking/>
        <SmartHotelBooking/>
        <Testimonials/>
        <Pricing/>
        <ContactUs/>
        <Footer/>

       
    </div>
  )
}

export default Home
