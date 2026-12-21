import BestSellers from "../components/BestSellers";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import NewArrivals from "../components/NewArrivals";
import PopularCategories from "../components/PopularCategories";

const Home = () => {
  return (
    <div className="pt-[10vh] dark:bg-gray-950 bg-gray-50">
      <Navbar />
      <Hero />
      <PopularCategories />
      <NewArrivals />
      <BestSellers />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;
