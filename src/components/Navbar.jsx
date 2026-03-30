import { useState, useRef, useEffect } from "react";
import Whatsapp from "../assets/images/whatsapp-icon.png";
import caller from "../assets/images/navbar-contact-min.jpg";

const currencies = [
  { symbol: "₦", name: "Nigerian Naira" },
  { symbol: "€", name: "European Euro" },
  { symbol: "$", name: "U.S. dollar" },
  { symbol: "£", name: "British Pound Sterling" },
  { symbol: "KSh", name: "Kenyan Shilling" },
  { symbol: "₹", name: "Indian Rupee" },
  { symbol: "R", name: "Rand" },
];

const phoneNumbers = [
  { number: "+234 814 408 4721", type: "whatsapp", href: "https://api.whatsapp.com/send?phone=2348144084721" },
  { number: "+234 814 880 8800", type: "phone", href: "tel:+2348148808800" },
  { number: "+234 808 953 0980", type: "phone", href: "tel:+2348089530980" },
  { number: "+234 813 697 1836", type: "phone", href: "tel:+2348136971836" },
  { number: "+234 916 118 0666", type: "skype", href: "tel:+2349161180666" },
];

function useOutsideClick(ref, callback) {
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) callback();
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [ref, callback]);
}

function WhatsAppIcon() {
  return <img src={Whatsapp} alt="WhatsApp" className="w-6 h-6" />;
}
function PhoneIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}
function SkypeIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.072 0C5.41 0 0 5.41 0 12.072c0 6.663 5.41 12.072 12.072 12.072 6.663 0 12.072-5.41 12.072-12.072C24.144 5.41 18.735 0 12.072 0zm2.518 17.392c-.61.175-1.254.262-1.93.262-1.792 0-3.23-.447-4.316-1.34-.47-.384-.855-.851-1.153-1.399-.298-.549-.447-1.09-.447-1.622 0-.335.121-.627.363-.875.242-.248.539-.372.89-.372.29 0 .539.087.745.26.207.174.38.433.52.779.163.397.34.728.533.993.192.265.468.487.828.666.36.179.838.268 1.434.268.812 0 1.47-.183 1.974-.549.504-.366.756-.802.756-1.308 0-.41-.124-.735-.374-.976-.249-.241-.574-.427-.976-.557-.402-.13-.948-.265-1.638-.405-1.063-.214-1.953-.474-2.671-.78-.718-.306-1.285-.73-1.7-1.273-.415-.543-.623-1.226-.623-2.049 0-.785.225-1.48.675-2.085.45-.605 1.1-1.073 1.95-1.404.85-.33 1.848-.496 2.993-.496.918 0 1.718.112 2.4.336.682.224 1.254.527 1.716.908.462.381.803.786 1.023 1.216.22.43.33.856.33 1.279 0 .329-.12.622-.36.879-.24.257-.537.386-.892.386-.319 0-.567-.08-.744-.241-.177-.16-.35-.408-.52-.743-.21-.44-.465-.804-.765-1.093-.3-.289-.78-.434-1.44-.434-.706 0-1.28.153-1.72.46-.44.307-.66.653-.66 1.038 0 .248.072.458.215.63.143.172.345.322.607.45.262.128.536.232.822.312.286.08.75.196 1.392.348.812.175 1.56.372 2.244.59.684.219 1.272.497 1.764.833.492.336.877.766 1.155 1.29.278.524.417 1.17.417 1.937 0 .854-.235 1.613-.705 2.277-.47.664-1.144 1.18-2.022 1.547z" />
    </svg>
  );
}
function ChevronDown({ open }) {
  return (
    <svg className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );
}

export default function Navbar() {
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCurrencyOpen, setMobileCurrencyOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);

  const phoneRef = useRef(null);
  const currencyRef = useRef(null);
  const accountRef = useRef(null);

  useOutsideClick(phoneRef, () => setPhoneOpen(false));
  useOutsideClick(currencyRef, () => setCurrencyOpen(false));
  useOutsideClick(accountRef, () => setAccountOpen(false));

  const closeAll = () => {
    setPhoneOpen(false);
    setCurrencyOpen(false);
    setAccountOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav className="bg-[#29abe2] sticky top-0 z-50 shadow-md w-full">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">

          {/* Logo */}
          <a href="https://hotels.ng" className="text-white text-xl font-bold tracking-tight hover:opacity-90 transition-opacity flex-shrink-0">
            hotels.ng
          </a>

          {/* DESKTOP (md+) */}
          <div className="hidden md:flex items-center gap-1">
            <div className="px-3 border-r border-white/30">
              <a href="https://api.whatsapp.com/send?phone=2348144084721" target="_blank" rel="noopener noreferrer"
                className="flex items-center text-white p-2 hover:bg-white/20 rounded-full transition-colors">
                <WhatsAppIcon />
              </a>
            </div>
            <div className="relative px-3 border-r border-white/30" ref={phoneRef}>
              <button onClick={() => { closeAll(); setPhoneOpen(!phoneOpen); }}
                className="flex items-center gap-2 bg-[#084482] text-white px-3 py-1.5 rounded-2xl transition-colors hover:bg-[#063366] text-sm">
                <img src={caller} alt="caller" className="w-8 h-8 rounded-full object-cover" />
                <div className="text-left">
                  <p className="text-[10px] opacity-80 leading-none">You can call us to book your hotel</p>
                  <p className="font-bold text-sm leading-tight">+234 814 880 8800</p>
                </div>
                <ChevronDown open={phoneOpen} />
              </button>
              {phoneOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50">
                  {phoneNumbers.map((p) => (
                    <a key={p.number} href={p.href} target={p.type === "whatsapp" ? "_blank" : "_self"} rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-gray-700 text-sm">
                      {p.type === "whatsapp" && <WhatsAppIcon />}
                      {p.type === "phone" && <PhoneIcon className="w-5 h-5 text-[#29abe2]" />}
                      {p.type === "skype" && <SkypeIcon className="w-5 h-5 text-blue-500" />}
                      <span>{p.number}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="relative px-3 border-r border-white/30" ref={currencyRef}>
              <button onClick={() => { closeAll(); setCurrencyOpen(!currencyOpen); }}
                className="flex items-center gap-1 text-white px-2 py-1.5 hover:bg-white/20 rounded transition-colors text-sm font-semibold">
                <span className="text-lg">🇳🇬</span>
                <span>{selectedCurrency.symbol}</span>
                <ChevronDown open={currencyOpen} />
              </button>
              {currencyOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 z-50">
                  <p className="px-4 py-2 text-xs text-gray-500 border-b border-gray-100">Choose your preferred currency for the hotel rates:</p>
                  {currencies.map((c) => (
                    <button key={c.name} onClick={() => { setSelectedCurrency(c); setCurrencyOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer transition-colors text-left ${selectedCurrency.name === c.name ? "bg-[#29abe2] text-white" : "text-gray-700 hover:bg-gray-50"}`}>
                      <span className="w-8 font-semibold">{c.symbol}</span>
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative px-3" ref={accountRef}>
              <button onClick={() => { closeAll(); setAccountOpen(!accountOpen); }}
                className="flex items-center gap-1.5 text-white px-2 py-1.5 hover:bg-white/20 rounded transition-colors text-sm">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
                <span className="font-medium">Account</span>
                <ChevronDown open={accountOpen} />
              </button>
              {accountOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl p-4 z-50 text-center">
                  <p className="text-gray-700 text-sm mb-3">Sign in to access exclusive member deals</p>
                  <a href="https://hotels.ng/signin" className="block w-full bg-[#29abe2] hover:bg-[#1a90c7] text-white font-semibold py-2 rounded transition-colors text-sm mb-3">Sign in</a>
                  <p className="text-gray-600 text-sm">New here?{" "}<a href="https://hotels.ng/signup" className="text-[#29abe2] hover:underline font-medium">Sign up</a></p>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE: hamburger only */}
          <button onClick={() => setMobileOpen(true)} className="flex md:hidden text-white p-1.5 hover:bg-white/20 rounded transition-colors" aria-label="Open menu">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER — matches screenshot exactly */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />

          {/* Drawer panel slides in from right */}
          <div className="absolute top-0 right-0 h-full w-4/5 max-w-xs bg-white shadow-2xl flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#29abe2]">
              <a href="https://hotels.ng" className="text-white text-lg font-bold">hotels.ng</a>
              <button onClick={() => setMobileOpen(false)} className="text-white hover:opacity-70 transition-opacity">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-5">

              {/* Change Currency */}
              <div>
                <p className="text-gray-800 font-bold text-base mb-3">Change Currency</p>
                <button
                  onClick={() => setMobileCurrencyOpen(!mobileCurrencyOpen)}
                  className="w-full flex items-center justify-between border border-gray-300 rounded px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-[#29abe2] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇳🇬</span>
                    <span>{selectedCurrency.symbol}</span>
                  </div>
                  <ChevronDown open={mobileCurrencyOpen} />
                </button>
                {mobileCurrencyOpen && (
                  <div className="mt-1 border border-gray-200 rounded shadow-sm overflow-hidden">
                    {currencies.map((c) => (
                      <button key={c.name} onClick={() => { setSelectedCurrency(c); setMobileCurrencyOpen(false); }}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors
                          ${selectedCurrency.name === c.name ? "bg-[#29abe2] text-white" : "text-gray-700 hover:bg-gray-50"}`}>
                        <span className="w-8 font-semibold">{c.symbol}</span>
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200" />

              {/* Auth buttons — Login outlined, Create Account filled blue */}
              <div className="flex flex-col gap-3">
                <a href="https://hotels.ng/signin" onClick={() => setMobileOpen(false)}
                  className="block text-center border border-[#29abe2] text-[#29abe2] font-semibold py-3 rounded hover:bg-blue-50 transition-colors text-sm">
                  Login
                </a>
                <a href="https://hotels.ng/signup" onClick={() => setMobileOpen(false)}
                  className="block text-center bg-[#29abe2] hover:bg-[#1a90c7] text-white font-bold py-3 rounded transition-colors text-sm">
                  Create Account
                </a>
              </div>

              <div className="border-t border-gray-200" />

              {/* Phone numbers */}
              <div>
                <p className="text-gray-800 font-bold text-base mb-2">Call us to book</p>
                {phoneNumbers.map((p) => (
                  <a key={p.number} href={p.href} target={p.type === "whatsapp" ? "_blank" : "_self"} rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 text-sm">
                    {p.type === "whatsapp" && <WhatsAppIcon />}
                    {p.type === "phone" && <PhoneIcon className="w-5 h-5 text-[#29abe2]" />}
                    {p.type === "skype" && <SkypeIcon className="w-5 h-5 text-blue-500" />}
                    <span>{p.number}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}