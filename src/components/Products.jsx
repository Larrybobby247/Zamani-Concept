import { useState } from "react";
import { Products, Categories } from "../data/data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { BrandIdentity } from "../data/data";

export default function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const allCategories = [
    { id: 0, name: "All", slug: "all" },
    ...Categories,
  ];

  const filtered =
    activeFilter === "all"
      ? Products
      : Products.filter((p) =>
          p.category.toLowerCase() === activeFilter.toLowerCase() ||
          p.category.toLowerCase().includes(activeFilter.toLowerCase())
        );

  return (
    <section id="products" className="bg-[#0f0d08] py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#C5A059]/3 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[#C5A059] text-xs tracking-[0.4em] uppercase font-medium">
                Our Collection
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Curated <span className="italic text-[#C5A059] font-semibold">Pieces</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveFilter(cat.slug)}
                className={`px-4 py-2 text-xs tracking-widest uppercase font-medium transition-all duration-300 border ${
                  activeFilter === cat.slug
                    ? "bg-[#C5A059] border-[#C5A059] text-[#0d0a05]"
                    : "border-[#C5A059]/20 text-[#8a7a66] hover:border-[#C5A059]/50 hover:text-[#C5A059]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group relative bg-[#12100a] border border-[#C5A059]/10 hover:border-[#C5A059]/30 overflow-hidden transition-all duration-500 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/5] bg-[#1a1208]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Top arrival badge */}
                {product.arrival === "top" && (
                  <div className="absolute top-3 left-3 bg-[#C5A059] text-[#0d0a05] text-[9px] font-black tracking-widest uppercase px-2.5 py-1 flex items-center gap-1">
                    <FontAwesomeIcon icon={faStar} className="text-[8px]" />
                    Top Pick
                  </div>
                )}
                {/* Category pill */}
                <div className="absolute top-3 right-3 bg-[#0d0a05]/80 backdrop-blur-sm text-[#C5A059] text-[9px] tracking-widest uppercase px-2.5 py-1 border border-[#C5A059]/20">
                  {product.category}
                </div>
                {/* Hover overlay with CTA */}
                <div className="absolute inset-0 bg-[#0d0a05]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href={`https://wa.me/${BrandIdentity.contact.phone.replace(/\s+/g, "").replace("+", "")}?text=I'm interested in the ${product.name} (${product.price})`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#C5A059] hover:bg-[#b08d42] text-[#0d0a05] text-xs font-bold tracking-widest uppercase px-5 py-2.5 flex items-center gap-2 transition-all duration-200 -translate-y-2 group-hover:translate-y-0 transform"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} />
                    Order Now
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 space-y-2">
                <h3 className="text-white text-sm font-medium tracking-wide">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-[#C5A059] text-sm font-bold tracking-wide">
                    ₦{product.price.replace(" NGN", "")}
                  </span>
                  <span className="text-[#8a7a66] text-[10px] tracking-widest uppercase">
                    {product.arrival === "top" ? "★ Featured" : "In Stock"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below grid */}
        <div className="text-center mt-12">
          <p className="text-[#8a7a66] text-sm mb-4">
            Looking for a custom design? We craft bespoke pairs just for you.
          </p>
          <a
            href={`https://wa.me/${BrandIdentity.contact.phone.replace(/\s+/g, "").replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[#C5A059]/40 hover:border-[#C5A059] text-[#C5A059] px-7 py-3 text-xs font-bold tracking-widest uppercase transition-all duration-300"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            Request Custom Order
          </a>
        </div>
      </div>
    </section>
  );
}
