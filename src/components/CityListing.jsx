import { states } from "../data/siteData";
import Dash from "./Dash";

export default function CityListing() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">
          Which City Do You Want To Book A Hotel?
        </h2>
        <p className="text-gray-500 text-sm mb-4 text-center">
          13,728 hotels in 1,483 cities / towns in Nigeria
        </p>
        <Dash />
        {/* Removed w-[1100px] — responsive grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5">
          {states.map((state) => (
            <div key={state.name}>
              <a
                href={state.href}
                className="text-sm font-bold text-blue-400 hover:text-blue-600 hover:underline transition-colors cursor-pointer"
              >
                Hotels in {state.name}
              </a>
              <p className="text-xs text-gray-500 mt-1">{state.available}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}