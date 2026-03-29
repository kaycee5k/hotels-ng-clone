import { topDeals } from "../data/siteData";
import Dash from "./Dash";

function DealCard({ deal }) {
  return (
    <a
      href={deal.href}
      className="block bg-white  overflow-hidden border border-gray-200  transition-all duration-200 cursor-pointer group"
    >
      <div className="relative overflow-hidden">
        <img
          src={deal.img}
          alt={deal.name}
          className="w-full h-44 object-cover  transition-transform duration-300"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/562x422/e2e8f0/94a3b8?text=Hotel";
          }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
        <span className="absolute top-2 left-[-2] bg-[#fc8233] text-white text-xs font-bold px-2 py-1 ">
          Up to {deal.discount} off
        </span>
      </div>
      <div className="p-6 border border-gray-500 ">
        <h3 className="font-semibold text-gray-800 text-sm  line-clamp-1">
          {deal.name}
        </h3>
        <p className="text-gray-500 text-xs mt-1">
          {deal.city}, {deal.state}
        </p>
      </div>
    </a>
  );
}

export default function TopDeals() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">
          Today's Top Hotel Deals
        </h2>
        <p className="text-gray-500 text-sm mb-6 text-center">
          A selection of the best hotel deals, only available today
        </p>
        <Dash />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-[1100px]">
          {topDeals.map((deal) => (
            <DealCard key={deal.name} deal={deal} />
          ))}
        </div>
      </div>
    </section>
  );
}
