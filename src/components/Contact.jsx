import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone, faMapMarkerAlt, faClock,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { BrandIdentity } from "../data/data";

export default function Contact() {
  const { contact, name } = BrandIdentity;

  const whatsappNumber = contact.phone.replace(/\s+/g, "").replace("+", "");

  return (
    <section id="contact" className="bg-[#0f0d08] py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent" />

      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#C5A059]/4 blur-[130px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] text-xs tracking-[0.4em] uppercase font-medium">
              Get In Touch
            </span>
            <div className="h-px w-8 bg-[#C5A059]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
            Let's Create <span className="italic text-[#C5A059] font-semibold">Together</span>
          </h2>
          <p className="text-[#8a7a66] text-sm max-w-md mx-auto leading-relaxed">
            {contact.shortDesc}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* LEFT: Contact Info */}
          <div className="space-y-6">
            {/* Info Cards */}
            {[
              {
                icon: faPhone,
                label: "Phone / Call",
                value: contact.phone,
                link: `tel:${contact.phone}`,
              },
              {
                icon: faWhatsapp,
                label: "WhatsApp",
                value: "Chat with us directly",
                link: `https://wa.me/${whatsappNumber}?text=Hello! I'm interested in your footwear.`,
                highlight: true,
              },
              {
                icon: faMapMarkerAlt,
                label: "Location",
                value: contact.address,
              },
              {
                icon: faClock,
                label: "Working Hours",
                value: contact.workingDays,
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`group flex items-start gap-5 p-5 border transition-all duration-300 ${
                  item.highlight
                    ? "bg-[#C5A059]/5 border-[#C5A059]/30 hover:border-[#C5A059]/60"
                    : "bg-[#12100a] border-[#C5A059]/10 hover:border-[#C5A059]/30"
                }`}
              >
                <div
                  className={`w-11 h-11 flex-shrink-0 flex items-center justify-center border transition-all duration-300 ${
                    item.highlight
                      ? "bg-[#C5A059] border-[#C5A059] text-[#0d0a05]"
                      : "border-[#C5A059]/20 group-hover:border-[#C5A059]/50 text-[#C5A059]"
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon} className="text-sm" />
                </div>
                <div>
                  <div className="text-[#8a7a66] text-[10px] tracking-widest uppercase mb-1">
                    {item.label}
                  </div>
                  {item.link ? (
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="text-white text-sm font-medium hover:text-[#C5A059] transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-white text-sm font-medium leading-relaxed">
                      {item.value}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              <a
                href={contact.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-[#C5A059]/20 hover:border-[#C5A059]/50 text-[#8a7a66] hover:text-[#C5A059] px-4 py-2.5 text-xs tracking-widest uppercase font-medium transition-all duration-300"
              >
                <FontAwesomeIcon icon={faInstagram} />
                Instagram
              </a>
              <a
                href={contact.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-[#C5A059]/20 hover:border-[#C5A059]/50 text-[#8a7a66] hover:text-[#C5A059] px-4 py-2.5 text-xs tracking-widest uppercase font-medium transition-all duration-300"
              >
                <FontAwesomeIcon icon={faFacebook} />
                Facebook
              </a>
            </div>
          </div>

          {/* RIGHT: Big CTA Panel */}
          <div className="relative">
            <div className="bg-[#12100a] border border-[#C5A059]/20 p-10 space-y-8">
              {/* Inner decorative corner lines */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#C5A059]/30" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[#C5A059]/30" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-[#C5A059]/30" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#C5A059]/30" />

              <div className="space-y-3 text-center">
                <div className="text-[#C5A059] text-xs tracking-[0.4em] uppercase font-medium">
                  Custom Orders Welcome
                </div>
                <h3 className="text-white text-2xl font-light tracking-tight leading-snug">
                  Have a design in mind?
                  <br />
                  <span className="italic text-[#C5A059] font-semibold">We bring it to life.</span>
                </h3>
                <p className="text-[#8a7a66] text-sm leading-relaxed max-w-xs mx-auto">
                  From color customization to fully bespoke patterns — our artisans craft exactly what you envision.
                </p>
              </div>

              {/* Action steps */}
              <div className="space-y-3">
                {[
                  { step: "01", text: "Share your design idea or reference" },
                  { step: "02", text: "We confirm size, material & color" },
                  { step: "03", text: "Your custom piece ships to you" },
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-4">
                    <div className="w-8 h-8 flex-shrink-0 border border-[#C5A059]/30 flex items-center justify-center">
                      <span className="text-[#C5A059] text-[10px] font-bold">{item.step}</span>
                    </div>
                    <span className="text-[#c8b89a] text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hello! I'd like to place a custom order.`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#b08d42] text-[#0d0a05] px-5 py-3.5 text-xs font-bold tracking-widest uppercase transition-all duration-300"
                >
                  <FontAwesomeIcon icon={faWhatsapp} />
                  WhatsApp Us
                </a>
                <a
                  href={`tel:${contact.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 border border-[#C5A059]/40 hover:border-[#C5A059] text-[#C5A059] px-5 py-3.5 text-xs font-bold tracking-widest uppercase transition-all duration-300"
                >
                  <FontAwesomeIcon icon={faPhone} />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
