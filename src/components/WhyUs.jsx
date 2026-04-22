import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { WhyChooseUs } from "../data/data";

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-[#0d0a05] py-24 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#C5A059]/4 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] text-xs tracking-[0.4em] uppercase font-medium">
              Our Commitment
            </span>
            <div className="h-px w-8 bg-[#C5A059]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
            Why Choose <span className="italic text-[#C5A059] font-semibold">Zamani</span>
          </h2>
          <p className="text-[#8a7a66] max-w-xl mx-auto text-sm leading-relaxed">
            Every pair tells a story of dedication, premium materials, and artisan skill passed through generations.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {WhyChooseUs.map((item, index) => (
            <div
              key={item.id}
              className="group relative bg-[#12100a] border border-[#C5A059]/10 hover:border-[#C5A059]/40 p-7 transition-all duration-500 hover:-translate-y-1 cursor-default"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C5A059]/0 to-transparent group-hover:via-[#C5A059]/60 transition-all duration-500" />

              {/* Icon */}
              <div className="w-12 h-12 border border-[#C5A059]/20 group-hover:border-[#C5A059]/60 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-[#C5A059]/5">
                <FontAwesomeIcon
                  icon={item.icon}
                  className="text-[#C5A059] text-lg"
                />
              </div>

              {/* Number */}
              <div className="text-[#C5A059]/10 text-5xl font-black absolute top-4 right-5 leading-none group-hover:text-[#C5A059]/15 transition-all duration-300">
                0{item.id}
              </div>

              {/* Content */}
              <h3 className="text-white text-sm font-semibold tracking-wide mb-2">
                {item.title}
              </h3>
              <p className="text-[#8a7a66] text-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent" />
    </section>
  );
}
