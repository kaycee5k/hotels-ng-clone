// import SearchBar from "./SearchBar";
import heroBg from "../assets/images/v7-homepage1.jpg";

export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center  h-[50vh] flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center w-full">
        <h1 className="text-white text-3xl md:text-5xl font-bold mb-2 drop-shadow">
          Find and book hotels in Nigeria.
        </h1>
        <p className="text-white/80 text-lg mb-8">
          Search through{" "}
          <span className="font-semibold text-white">13,728 hotels</span> in
          Nigeria
        </p>
      </div>
      {/* <SearchBar /> */}
    </section>
  );
}
