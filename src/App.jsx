import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SuggestedDestinations from "./components/SuggestedDestinations";
import TopDeals from "./components/TopDeals";
import PopularCities from "./components/PopularCities";
import CityListing from "./components/CityListing";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
      <div className="min-h-screen font-sans bg-white">
      <Navbar />
      <Hero />
      <SuggestedDestinations />
      {/* <TopDeals /> */}
      {/* <PopularCities /> */}
      {/* <CityListing /> */}
      {/* <Newsletter /> */}
      {/* <Footer /> */}
    </div>
  );
}

export default App;
