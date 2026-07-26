import HeroSlider from "./components/HeroSlider";
import Statistics from "./components/Statistics";
import WhyChooseUs from "./components/WhyChooseUs";
import ServicesOverview from "./components/ServicesOverview";
import ClinicGallery from "./components/ClinicGallery";
import Testimonials from "./components/Testimonials";
import AppointmentForm from "./components/AppointmentForm";
import GoogleMap from "./components/GoogleMap";
import CTA from "./components/CTA";
export default function Home() {
  return (
    <main>
      <HeroSlider />
<Statistics />
<WhyChooseUs />
<ServicesOverview />
<ClinicGallery />
<Testimonials />
<AppointmentForm />
<GoogleMap />
<CTA />
    </main>
  );
}