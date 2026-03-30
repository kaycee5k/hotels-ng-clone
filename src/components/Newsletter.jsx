import { useState } from "react";
import Dash from "./Dash";
import bbc from "../assets/images/bbc.png";
import forbs from "../assets/images/forbs.png";
import newsweek from "../assets/images/newsweek.png";
import webafrica from "../assets/images/webafrica.png";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-12">
      {/* Email signup */}
      <div className="bg-[#fafafa] p-6 md:p-8">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-gray-800 text-2xl md:text-3xl font-bold mb-2">
            Special Hotel Deals and Offers
          </h2>
          <p className="text-gray-500 mb-6 text-sm">
            Enter your email address to receive secret hotel deals
          </p>
          {submitted ? (
            <p className="text-green-600 font-semibold text-lg">✅ You're subscribed! Watch your inbox.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              {/* Removed w-[400px] — now fluid */}
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded border border-gray-400 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#04abff]"
              />
              <button
                type="submit"
                className="bg-[#04abff] text-white font-bold px-6 py-3 rounded hover:bg-blue-600 transition-colors cursor-pointer text-sm whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Featured in */}
      <div className="mt-10 flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">We've been featured in</h2>
        <Dash />
        {/* Responsive logo row — wraps on small screens */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-4">
          <img src={bbc} alt="BBC" className="h-8 object-contain" />
          <img src={forbs} alt="Forbes" className="h-8 object-contain" />
          <img src={newsweek} alt="Newsweek" className="h-8 object-contain" />
          <img src={webafrica} alt="Web Africa" className="h-8 object-contain" />
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-600 mt-10 text-center">
          Get More Bookings for Your Hotel
        </h2>
        <p className="text-gray-500 text-sm mt-2 mb-6 text-center max-w-sm">
          Find out why over 13,137 hotel managers trust Hotels.ng
        </p>
        <a
          href="https://hotels.ng/list-your-hotel"
          className="bg-[#04abff] text-white font-bold px-8 py-3 rounded hover:bg-blue-600 transition-colors cursor-pointer text-sm"
        >
          Add Your Hotel
        </a>
      </div>
    </section>
  );
}