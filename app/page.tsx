import HeroSlider from "./components/HeroSlider";
import Statistics from "./components/Statistics";
import WhyChooseUs from "./components/WhyChooseUs";
import ServicesOverview from "./components/ServicesOverview";
import AppointmentForm from "./components/AppointmentForm";
import ClinicGallery from "./components/ClinicGallery";
import Testimonials from "./components/Testimonials";
import GoogleMap from "./components/GoogleMap";
import CTA from "./components/CTA";

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <Statistics />
      <WhyChooseUs />
      <ServicesOverview />

      <AppointmentForm />

      <ClinicGallery />
      <Testimonials />
      <GoogleMap />
      <CTA />
    </main>
  );
}