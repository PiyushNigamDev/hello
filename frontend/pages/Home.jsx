import { useState } from 'react';
import Navbar from '../Components/Navbar';
import Slider from '../Components/Slider';
import Services from '../Components/Services';
import WhyChooseUs from '../Components/WhyChooseUs';
import VisionMission from '../Components/VisionMission';
import Testimonials from '../Components/Testimonials';
import RegisterForm from '../Components/RegisterForm';
import Footer from '../Components/Footer';

export default function Home() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  return (
    <>
      <Navbar onSignUp={() => setIsRegisterOpen(true)} />
      <main>
        <Slider />
        <Services />
        <WhyChooseUs />
        <VisionMission />
        <Testimonials />
      </main>
      <Footer />
      {isRegisterOpen && <RegisterForm onClose={() => setIsRegisterOpen(false)} />}
    </>
  );
}
