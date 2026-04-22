import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { BrandIdentity, Categories } from "../data/data";

export default function Footer() {
  const { name, contact, footer } = BrandIdentity;

  return (
    <footer className="bg-[#0a0805] border-t border-[#C5A059]/15">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border-2 border-[#C5A059] flex items-center justify-center">
                <span className="text-[#C5A059] font-black text-sm">Z</span>
              </div>
              <span className="text-white font-light tracking-[0.3em] text-sm uppercase">
                {name}
              </span>
            </div>
            <p className="text-[#8a7a66] text-sm leading-relaxed max-w-xs">
              {footer.description}
            </p>
            <div className="flex gap-3">
              <a
                href={contact.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-[#C5A059]/20 hover:border-[#C5A059] hover:text-[#C5A059] flex items-center justify-center text-[#8a7a66] transition-all duration-300"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-sm" />
              </a>
              <a
                href={contact.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-[#C5A059]/20 hover:border-[#C5A059] hover:text-[#C5A059] flex items-center justify-center text-[#8a7a66] transition-all duration-300"
              >
                <FontAwesomeIcon icon={faFacebook} className="text-sm" />
              </a>
              <a
                href={`https://wa.me/${contact.phone.replace(/\s+/g, "").replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-[#C5A059]/20 hover:border-[#C5A059] hover:text-[#C5A059] flex items-center justify-center text-[#8a7a66] transition-all duration-300"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-5">
            <h4 className="text-white text-xs tracking-[0.3em] uppercase font-semibold">
              Categories
            </h4>
            <ul className="space-y-3">
              {Categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#products"
                    className="text-[#8a7a66] text-sm hover:text-[#C5A059] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-[#C5A059]/30 group-hover:w-5 group-hover:bg-[#C5A059] transition-all duration-300" />
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Quick */}
          <div className="space-y-5">
            <h4 className="text-white text-xs tracking-[0.3em] uppercase font-semibold">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FontAwesomeIcon icon={faPhone} className="text-[#C5A059] text-xs mt-0.5 flex-shrink-0" />
                <a href={`tel:${contact.phone}`} className="text-[#8a7a66] text-sm hover:text-[#C5A059] transition-colors">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-[#C5A059] text-xs mt-0.5 flex-shrink-0" />
                <span className="text-[#8a7a66] text-sm leading-relaxed">
                  {contact.address}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#C5A059]/10 py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#8a7a66] text-xs tracking-wider">
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p className="text-[#8a7a66] text-xs tracking-wider">
            Crafted with ❤️ in Ibadan, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
