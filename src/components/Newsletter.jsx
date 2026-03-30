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
      <div className="bg-[#fafafa] p-8">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-gray-800 text-2xl md:text-3xl font-bold mb-2">
            Special Hotel Deals and Offers
          </h2>
          <p className="text-gray-500  mb-6 text-sm">
            Enter your email address to receive secret hotels deals
          </p>
          {submitted ? (
            <p className="text-white font-semibold text-lg">
              ✅ You're subscribed! Watch your inbox.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded border border-gray-500 w-[400px] text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="bg-[#04abff] text-white font-bold px-6 py-3 rounded hover:bg-blue-600 transition-colors cursor-pointer text-sm"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-center mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">
          We've been featured in
        </h2>
        <Dash />

        <div className="flex items-center justify-center gap-8 mt-4 ">
          <img src={bbc} alt="BBC" />
          <img src={forbs} alt="FORBES" />
          <img src={newsweek} alt="NEWSWEEK" />
          <img src={webafrica} alt="WEB AFRICA" />
        </div>
        <h2 className="text-[30px] font-bold text-gray-600 mt-8 text-center">
          Get More Bookings for Your Hotel
        </h2>
        <p className="text-gray-500 text-sm mb-6 text-center">
          Find out why over 13,137 hotels managers trust Hotels.ng
        </p>
        <button
          type="submit"
          className="bg-[#04abff] text-white font-bold px-6 py-3 rounded hover:bg-blue-600 transition-colors cursor-pointer text-sm"
        >
          Add Your Hotel
        </button>
      </div>
    </section>
  );
}
