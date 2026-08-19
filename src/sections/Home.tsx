
import Navbar from '../components/Navbar'
import Hero from './Hero'
import Badges from './Badges'
import FeaturedDestinations from './FeaturedDestinations'
import CoreFeatures from './CoreFeatures'
import Testimonials from './Testimonials'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Badges/>
        <FeaturedDestinations/>
        <CoreFeatures/>
        <Testimonials/>

       
    </div>
  )
}

export default Home
