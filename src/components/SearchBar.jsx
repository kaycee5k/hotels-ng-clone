import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      window.open(
        `https://hotels.ng/hotels-in-${query.toLowerCase().replace(/\s+/g, "-")}`,
        "_blank",
      );
    }
  };

  return (
    <div className="sticky top-[0px]">
    <form
      onSubmit={handleSearch}
      className="flex flex-col sm:flex-row gap-2 bg-white  p-[40px] shadow-xl w-[1100px] z-10 absolute top-[140px] right-[-550px]"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter city, hotel name or area..."
        className="flex-1 px-4 py-3 text-gray-800 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400 text-sm"
      />
      <input
        type="date"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 px-4 py-3 text-gray-800 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400 text-sm"
      />
      <button
        type="submit"
        className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-md transition-colors cursor-pointer text-sm"
      >
        Find Hotels
      </button>
    </form>
    </div>
  );
}
