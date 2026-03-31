import { popularCities } from "../data/siteData";
import Dash from "./Dash";

function CityCard({ city }) {
  return (
    <a
      href={city.href}
      className="relative block rounded-xl overflow-hidden h-52 cursor-pointer group"
      style={{ backgroundImage: `url(${city.img})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <img src={city.img} alt="" className="hidden"
        onError={(e) => {
          e.target.closest("a").style.backgroundImage =
            `url(https://placehold.co/400x300/1e3a5f/ffffff?text=${city.name})`;
        }}
      />

      {/* Gradient overlay — darkens more on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300" />

      {/* Content — slides UP on hover to make room for the button */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-4 transition-all duration-300 group-hover:-translate-y-4">
        <span className="text-2xl font-extrabold">{city.count}</span>
        <h3 className="text-lg font-bold">{city.name} Hotels</h3>
      </div>

      {/* Button — slides UP into view from below on hover */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <span className="border border-white text-white text-sm font-semibold px-5 py-2 rounded bg-black/20 backdrop-blur-sm whitespace-nowrap hover:bg-blue-400 hover:border-blue-400 transition duration-500 ease-in-out">
          Book Hotels in {city.name}
        </span>
      </div>
    </a>
  );
}

export default function PopularCities() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">Popular cities with Hotels.ng travellers</h2>
        <p className="text-gray-500 text-sm mb-4 text-center">See the top destinations people are traveling to</p>
        <Dash />

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularCities.map((city) => (
            <CityCard key={city.name} city={city} />
          ))}
        </div>
      </div>
    </section>
  );
}