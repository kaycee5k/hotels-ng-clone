import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      window.open(`https://hotels.ng/hotels-in-${query.toLowerCase().replace(/\s+/g, "-")}`, "_blank");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center relative">
    <div className="w-full lg:w-[1100px] bg-white shadow-xl px-4 py-5 md:py-6 lg:absolute lg:top-[-40px]">
      <div className="max-w-5xl mx-auto">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter city, hotel name or area..."
            className="flex-1 px-4 py-3 text-gray-800 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#29abe2] text-sm"
          />
          <input
            type="date"
            className="flex-1 sm:flex-none sm:w-44 px-4 py-3 text-gray-800 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#29abe2] text-sm"
          />
          <button
            type="submit"
            className="bg-[#0fa9f0] hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-md transition-colors cursor-pointer text-sm whitespace-nowrap"
          >
            Find Hotels
          </button>
        </form>
      </div>
    </div>
    </div>
  );
}