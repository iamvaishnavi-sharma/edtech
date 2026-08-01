import Navbar from "../components/layout/NavBar"
import Hero from "../components/sections/Hero"
// import Stats from "../components/sections/Stats";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Courses from "../components/sections/Courses"
import TutorSection from "../components/sections/TutorSection";
import Testimonials from "../components/sections/Testimonial";
import Footer from "../components/layout/Footer"


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Courses />
      <TutorSection/>
      <Testimonials/>
      <Footer/>
    </>
  );
} 