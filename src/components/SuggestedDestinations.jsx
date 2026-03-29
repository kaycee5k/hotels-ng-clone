import { destinations } from "../data/siteData";

export default function SuggestedDestinations() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 my-[100px] flex flex-col justify-center items-center">
      <div className="flex flex-col items-center mb-7">
        <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">
          Suggested Destinations in Nigeria
        </h2>
        <p className="text-gray-500 text-sm mb-6 text-center">
          Below are the most popular travel destinations in Nigeria
        </p>
        <div className="border-2 w-[4rem] border-[#00aeff] "></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 w-[1100px] ">
        {destinations.map((dest) => (
          <a
            key={dest.name}
            href={dest.href}
            className="block bg-white hover:bg-[#00aeff] border-2 border-[#00aeff] rounded-lg p-4 text-center hover:shadow-md hover:border-[#00aeff] transition-all cursor-pointer group"
          >
            <h3 className="font-bold text-[#00aeff] group-hover:text-white transition-colors text-[16px]">
              Hotels in {dest.name}
            </h3>
            <p className="text-gray-500 text-[14px] mt-1">{dest.count} hotels</p>
          </a>
        ))}
      </div>
    </section>
  );
}
