import appMockup from "../assets/images/app-image.png";

export default function GetApp() {
  return (
    <div>
      {/* App download section */}
      <section className="bg-[#eaf6fd] pt-10 pb-0 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-6 md:gap-8">

          {/* Phone mockup — hidden on very small, shown centered on mobile */}
          <div className="flex-1 flex justify-center">
            <img
              src={appMockup}
              alt="Hotels.ng mobile app"
              className="max-h-64 md:max-h-96 object-contain drop-shadow-xl"
            />
          </div>

          {/* Text + store buttons */}
          <div className="flex-1 text-center md:text-left pb-8 md:pb-0">
            <h2 className="text-3xl md:text-5xl font-bold text-[#29abe2] leading-tight mb-3">
              Get the <br /> Hotels.ng app
            </h2>
            <p className="text-gray-800 font-bold text-lg md:text-xl mb-2">
              Download the hotels.ng app and book a hotel instantly
            </p>
            <p className="text-gray-600 text-sm mb-6">
              Book your hotel instantly with our Android and iOS Apps.
            </p>

            {/* Store buttons — stacked on mobile, row on sm+ */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a href="https://play.google.com/store/apps/details?id=ng.hotels.hotels" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-5 py-3 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white flex-shrink-0">
                  <path d="M3.18 23.76c.3.16.64.2.97.1l13.2-7.62-2.82-2.82-11.35 10.34zM.5 1.4A1.5 1.5 0 0 0 0 2.5v19a1.5 1.5 0 0 0 .5 1.1l.1.08L14.07 12v-.33L.6 1.32.5 1.4zM22.54 10.28l-2.82-1.63-3.15 3.15 3.15 3.15 2.85-1.64a2 2 0 0 0 0-3.03zM4.15.14L17.36 7.76l-2.82 2.82L3.18.24A1.5 1.5 0 0 1 4.15.14z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wide opacity-80">Get it on</p>
                  <p className="text-base font-semibold leading-tight">Google Play</p>
                </div>
              </a>

              <a href="https://apps.apple.com/ng/app/hotels-ng/id1045143321" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-5 py-3 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white flex-shrink-0">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.18 1.27-2.16 3.8.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.37 2.78M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wide opacity-80">Download on the</p>
                  <p className="text-base font-semibold leading-tight">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Email unlock bar */}
      <section className="bg-[#084482] py-5">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-white">
            <div className="bg-white/20 rounded-full p-2.5 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div className="text-center sm:text-left">
              <p className="font-bold text-sm md:text-base">Enter your email address to unlock hotel deals</p>
              <p className="text-[#29abe2] text-xs md:text-sm">Sign up to start receiving exclusive offers</p>
            </div>
          </div>
          {/* Email form — stacked on mobile */}
          <form onSubmit={(e) => e.preventDefault()} className="flex w-full sm:w-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 sm:w-56 px-4 py-2 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#29abe2]"
            />
            <button
              type="submit"
              className="bg-[#29abe2] hover:bg-[#1a90c7] text-white font-bold px-5 py-2 transition-colors cursor-pointer text-sm whitespace-nowrap"
            >
              Unlock
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}