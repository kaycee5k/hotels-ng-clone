import { destinations } from "../data/siteData";
import Dash from "./Dash";

export default function SuggestedDestinations() {
  return (
    <section className="w-full px-4 py-12 my-8 flex flex-col justify-center items-center">
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">
          Suggested Destinations in Nigeria
        </h2>
        <p className="text-gray-500 text-sm mb-4 text-center">
          Below are the most popular travel destinations in Nigeria
        </p>
        <Dash />
      </div>

      {/* Removed w-[1100px] — now fully fluid */}
      <div className="w-full max-w-6xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {destinations.map((dest) => (
          <a
            key={dest.name}
            href={dest.href}
            className="block bg-white hover:bg-[#00aeff] border-2 border-[#00aeff] rounded-lg p-3 text-center hover:shadow-md transition-all cursor-pointer group"
          >
            <h3 className="font-bold text-[#00aeff] group-hover:text-white transition-colors text-sm md:text-base">
              Hotels in {dest.name}
            </h3>
            <p className="text-gray-500 group-hover:text-white/80 text-xs mt-1">{dest.count} hotels</p>
          </a>
        ))}
      </div>
    </section>
  );
}