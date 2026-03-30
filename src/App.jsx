import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SuggestedDestinations from "./components/SuggestedDestinations";
import TopDeals from "./components/TopDeals";
import PopularCities from "./components/PopularCities";
import CityListing from "./components/CityListing";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import GetApp from "./components/GetApp";
import SearchBar from "./components/SearchBar"

function App() {
  return (
    <div className="min-h-screen font-sans bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <SearchBar/>
      <SuggestedDestinations />
      <TopDeals />
      <PopularCities />
      <CityListing />
      <Newsletter />
      <GetApp />
      <Footer />
    </div>
  );
}

export default App;
