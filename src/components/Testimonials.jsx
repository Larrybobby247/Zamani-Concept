import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { Testimonials } from "../data/data";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#0d0a05] py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent" />

      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-[#C5A059]/3 blur-[120px] rounded-full" />
        <div className="absolute right-0 top-0 w-[300px] h-[300px] bg-[#8B6914]/5 blur-[80px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] text-xs tracking-[0.4em] uppercase font-medium">
              Client Stories
            </span>
            <div className="h-px w-8 bg-[#C5A059]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
            What Our <span className="italic text-[#C5A059] font-semibold">Clients</span> Say
          </h2>
          <p className="text-[#8a7a66] text-sm max-w-md mx-auto leading-relaxed">
            From Ibadan to London, our craftsmanship speaks for itself.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`group relative bg-[#12100a] border border-[#C5A059]/10 hover:border-[#C5A059]/30 p-7 transition-all duration-500 hover:-translate-y-1 ${
                index % 2 === 1 ? "lg:mt-6" : ""
              }`}
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C5A059]/0 group-hover:bg-[#C5A059]/40 transition-all duration-500" />

              {/* Quote Icon */}
              <div className="mb-5">
                <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center">
                  <FontAwesomeIcon icon={faQuoteLeft} className="text-[#C5A059] text-sm" />
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C5A059] text-xs">★</span>
                ))}
              </div>

              {/* Comment */}
              <p className="text-[#c8b89a] text-sm leading-relaxed italic mb-6">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div className="border-t border-[#C5A059]/10 pt-4 space-y-1">
                <div className="text-white text-sm font-semibold tracking-wide">
                  {testimonial.name}
                </div>
                <div className="flex items-center gap-1.5 text-[#8a7a66] text-xs">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-[#C5A059] text-[10px]" />
                  {testimonial.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 border border-[#C5A059]/20 bg-[#12100a] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-xl font-light tracking-wide">
              Ready to find your <span className="italic text-[#C5A059] font-semibold">perfect pair?</span>
            </h3>
            <p className="text-[#8a7a66] text-sm mt-1">
              Join hundreds of satisfied customers across Nigeria and beyond.
            </p>
          </div>
          <a
            href="#products"
            className="flex-shrink-0 bg-[#C5A059] hover:bg-[#b08d42] text-[#0d0a05] px-8 py-3.5 text-sm font-bold tracking-widest uppercase transition-all duration-300"
          >
            Shop Collection
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent" />
    </section>
  );
}
