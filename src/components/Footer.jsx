import { footerLinks } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-white text-blue-400 pt-12 pb-6 ">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="https://hotels.ng" className="flex items-center gap-1 mb-3">
              <span className="text-xl font-extrabold text-red-500">Hotels</span>
              <span className="text-xl font-extrabold text-white">.ng</span>
            </a>
            <p className="text-sm text-blue-400 leading-relaxed">
              Nigeria's leading hotel booking platform. Find and book the best hotels across all 36 states.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://wa.me/2348144084721" className="text-blue-400 hover:text-green-400 transition-colors text-sm">WhatsApp</a>
              <a href="tel:+2348144084721" className="text-blue-400 hover:text-white transition-colors text-sm">Call Us</a>
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-gray-400 font-semibold mb-3 text-sm uppercase tracking-wide">{group}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-blue-400 hover:text-white hover:underline transition-colors cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Hotels.ng. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="https://hotels.ng/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="https://hotels.ng/terms" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}