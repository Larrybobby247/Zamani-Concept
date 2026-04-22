import { BrandIdentity } from "../data/data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function Hero() {
  const { hero, contact } = BrandIdentity;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0d0a05]"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Warm grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
        />
        {/* Radial gold glow */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-[#C5A059]/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#8B6914]/8 blur-[100px]" />

        {/* Decorative vertical lines */}
        <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-[#C5A059]/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#C5A059]/6 to-transparent" />

        {/* Large decorative letter */}
        <div className="absolute -right-8 top-1/2 -translate-y-1/2 text-[28vw] font-black text-[#C5A059]/[0.03] leading-none select-none tracking-tight">
          Z
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* LEFT: Text Content */}
        <div className="space-y-8">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-[#C5A059]" />
            <span className="text-[#C5A059] text-xs tracking-[0.4em] uppercase font-medium">
              Luxury Leather Footwear
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-[1.1] tracking-tight">
            Step Into
            <br />
            <span
              className="italic font-semibold"
              style={{ color: "#C5A059" }}
            >
              Perfection
            </span>
            <br />
            <span className="text-[#c8b89a]">Handcrafted.</span>
          </h1>

          {/* Description */}
          <p className="text-[#8a7a66] text-base leading-relaxed max-w-md">
            {hero.description}
          </p>

          {/* Stats row */}
          <div className="flex gap-8 py-4 border-y border-[#C5A059]/15">
            {[
              { value: "12+", label: "Products" },
              { value: "4", label: "Categories" },
              { value: "100%", label: "Handcrafted" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-[#C5A059]">
                  {stat.value}
                </div>
                <div className="text-[#8a7a66] text-xs tracking-widest uppercase mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="group flex items-center gap-3 bg-[#C5A059] hover:bg-[#b08d42] text-[#0d0a05] px-7 py-3.5 text-sm font-bold tracking-widest uppercase transition-all duration-300"
            >
              View Collection
              <FontAwesomeIcon
                icon={faArrowRight}
                className="text-xs group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href={`${contact.whatsapp}/${contact.phone.replace(/\s+/g, "").replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-[#C5A059]/40 hover:border-[#C5A059] text-[#C5A059] px-7 py-3.5 text-sm font-medium tracking-widest uppercase transition-all duration-300"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
              Order Custom
            </a>
          </div>
        </div>

        {/* RIGHT: Visual Panel */}
        <div className="relative hidden lg:block">
          <div className="relative">
            {/* Main image frame */}
            <div className="relative z-10 border border-[#C5A059]/20 overflow-hidden">
              <div
                className="w-full aspect-[3/4] bg-gradient-to-br from-[#1a1208] via-[#241a0a] to-[#0d0a05] flex items-center justify-center"
              >
                {/* Decorative shoe silhouette placeholder */}
                <div className="text-center space-y-4 opacity-40">
                  <div className="text-8xl">👞</div>
                  <div className="text-[#C5A059] text-xs tracking-[0.4em] uppercase">
                    Premium Craftsmanship
                  </div>
                </div>
                {/* Inner gold frame */}
                <div className="absolute inset-4 border border-[#C5A059]/10" />
              </div>
            </div>

            {/* Offset accent box */}
            <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-[#C5A059]/20 -z-0" />

            {/* Floating badge */}
            <div className="absolute -left-6 top-1/3 bg-[#C5A059] text-[#0d0a05] px-4 py-3 text-center shadow-xl shadow-[#C5A059]/20 z-20">
              <div className="text-2xl font-black leading-none">40–47</div>
              <div className="text-[10px] font-bold tracking-widest uppercase mt-0.5">
                Sizes
              </div>
            </div>

            {/* Floating location badge */}
            <div className="absolute -right-4 top-8 bg-[#0d0a05] border border-[#C5A059]/30 px-4 py-3 z-20">
              <div className="text-[#C5A059] text-[10px] tracking-widest uppercase font-bold">
                📍 Ibadan, Nigeria
              </div>
              <div className="text-[#8a7a66] text-[10px] tracking-wider mt-0.5">
                Shipping Worldwide
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="text-[#C5A059] text-[10px] tracking-widest uppercase">
          Scroll
        </div>
        <div className="w-px h-12 bg-gradient-to-b from-[#C5A059] to-transparent" />
      </div>
    </section>
  );
}
